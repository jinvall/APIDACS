import { LifecycleEngine } from '../lifecycle.js';
import { IntegrityRegistry } from '../registry.js';
import {
  FindingSummary,
  FixExecutionRecord,
  FixHistoryEvent,
  FixProposal,
  FixVerificationReport,
} from '../types.js';
import { FixExecutor } from './executor.js';
import { createDefaultFixProviders, FixProvider } from './providers.js';
import { FixValidator } from './validator.js';

export interface FixBundleForFinding {
  proposals: FixProposal[];
  executions: FixExecutionRecord[];
  history: FixHistoryEvent[];
}

/**
 * Coordinates evidence-based FixProviders, safety validation (FixValidator),
 * authorized atomic execution/rollback (FixExecutor), audit persistence (FixHistory),
 * and real post-remediation scan verification.
 */
export class FixEngine {
  public readonly validator: FixValidator;
  public readonly executor: FixExecutor;
  private readonly providers: FixProvider[];

  constructor(
    private readonly registry: IntegrityRegistry,
    private readonly lifecycle: LifecycleEngine,
    providers?: FixProvider[],
  ) {
    this.validator = new FixValidator();
    this.executor = new FixExecutor(registry, this.validator);
    this.providers = providers ?? createDefaultFixProviders();
  }

  public getBundleForFinding(findingId: string): FixBundleForFinding {
    return {
      proposals: this.registry.listFixProposalsForFinding(findingId),
      executions: this.registry.listFixExecutionsForFinding(findingId),
      history: this.registry.listFixHistoryForFinding(findingId),
    };
  }

  private getDependentComponents(finding: FindingSummary): string[] {
    const edges = this.registry.db
      .prepare('SELECT source_label, target_label, file_path FROM dependency_edges WHERE project_id = ?')
      .all(finding.projectId) as Array<{ source_label: string; target_label: string; file_path: string }>;

    const deps = new Set<string>();
    for (const edge of edges) {
      if (
        (finding.filePath !== '<project>' && (edge.target_label.includes(finding.filePath) || edge.file_path === finding.filePath)) ||
        (finding.symbol && (edge.target_label.includes(finding.symbol) || edge.source_label.includes(finding.symbol)))
      ) {
        deps.add(edge.source_label);
        deps.add(edge.target_label);
      }
      if (deps.size >= 12) break;
    }
    return Array.from(deps).slice(0, 12);
  }

  /**
   * Read-only w.r.t. project source files! Generates and validates candidate proposals
   * and records them in SQLite. Never touches source files on disk.
   */
  public generateProposalsForFinding(
    projectRoot: string,
    findingId: string,
    actor = 'fix-engine',
  ): FixBundleForFinding {
    const project = this.registry.ensureProject(projectRoot);
    const finding = this.lifecycle.getFindingSummaries(project.id).find((f) => f.id === findingId);
    if (!finding) {
      throw new Error(`Finding not found: ${findingId}`);
    }

    const dependentComponents = this.getDependentComponents(finding);
    const matchingProviders = this.providers.filter((p) => p.supports(finding));
    const generated: FixProposal[] = [];

    for (const provider of matchingProviders) {
      const items = provider.generate({
        projectRoot,
        registry: this.registry,
        finding,
        dependentComponents,
      });
      generated.push(...items);
    }

    // Fallback when no specialized provider matches — always honest manual guidance
    if (generated.length === 0) {
      const now = new Date().toISOString();
      generated.push({
        id: `fixp_manual_${finding.id.slice(-10)}`,
        projectId: finding.projectId,
        findingId: finding.id,
        providerId: 'provider.manual-fallback',
        title: `Manual remediation guidance for ${finding.ruleId}`,
        category: 'PROJECT_STRUCTURE_INTEGRITY',
        affectedFiles: finding.filePath !== '<project>' ? [finding.filePath] : [],
        changes: [],
        originalContext: '',
        proposedReplacement: '',
        unifiedDiff: '',
        explanation:
          'No automatic remediation strategy has sufficient evidence to safely modify code for this finding.',
        expectedOutcome: 'Developer resolves the finding manually and re-runs verification.',
        potentialSideEffects: ['No files will be modified automatically.'],
        dependentComponents,
        riskLevel: 'MEDIUM',
        confidenceScore: 0.35,
        validationStatus: 'MANUAL_REQUIRED',
        validationResult: null,
        manualInterventionRequired: true,
        manualGuidance: `Inspect ${finding.filePath}:${finding.line} (${finding.message}). Apply the minimal root-cause correction manually and re-run the integrity scan.`,
        status: 'PROPOSED',
        approvedBy: null,
        approvedAt: null,
        rejectedBy: null,
        rejectedAt: null,
        rejectionReason: null,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const proposal of generated) {
      const existing = this.registry.getFixProposal(proposal.id);
      const validation = this.validator.validateProposal(projectRoot, proposal);
      proposal.validationStatus = validation.status;
      proposal.validationResult = validation;

      // Preserve prior terminal decisions if the proposal wasn't changed
      if (existing && (existing.status === 'APPLIED' || existing.status === 'APPROVED')) {
        proposal.status = existing.status;
        proposal.approvedBy = existing.approvedBy;
        proposal.approvedAt = existing.approvedAt;
      }

      this.registry.upsertFixProposal(proposal);
      this.registry.appendFixHistory({
        projectId: proposal.projectId,
        findingId: proposal.findingId,
        proposalId: proposal.id,
        action: existing ? 'VALIDATED' : 'PROPOSED',
        actor,
        details: `${existing ? 'Re-validated' : 'Generated'} proposal "${proposal.title}" — status: ${validation.status}.`,
        metadata: {
          manualInterventionRequired: proposal.manualInterventionRequired,
          riskLevel: proposal.riskLevel,
          confidenceScore: proposal.confidenceScore,
          blockingErrors: validation.blockingErrors,
        },
      });
    }

    return this.getBundleForFinding(findingId);
  }

  public rejectProposal(proposalId: string, actor: string, reason = 'Rejected by developer review'): FixProposal {
    const proposal = this.registry.getFixProposal(proposalId);
    if (!proposal) throw new Error(`Fix proposal not found: ${proposalId}`);
    if (proposal.status === 'APPLIED') {
      throw new Error('Cannot reject an already applied proposal. Use rollback if you want to revert it.');
    }
    const now = new Date().toISOString();
    this.registry.updateFixProposalState(proposalId, {
      status: 'REJECTED',
      rejectedBy: actor,
      rejectedAt: now,
      rejectionReason: reason,
    });
    this.registry.appendFixHistory({
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      action: 'REJECTED',
      actor,
      details: `Proposal rejected: ${reason}`,
    });
    return this.registry.getFixProposal(proposalId)!;
  }

  public approveProposal(projectRoot: string, proposalId: string, actor: string): FixProposal {
    const proposal = this.registry.getFixProposal(proposalId);
    if (!proposal) throw new Error(`Fix proposal not found: ${proposalId}`);
    if (proposal.manualInterventionRequired) {
      throw new Error('Manual-only proposals cannot be approved for automated execution.');
    }
    if (proposal.status === 'APPLIED') {
      throw new Error('Proposal has already been applied.');
    }

    const validation = this.validator.validateProposal(projectRoot, proposal);
    this.registry.updateFixProposalState(proposalId, {
      validationStatus: validation.status,
      validationResult: validation,
    });
    if (!validation.valid) {
      throw new Error(`Cannot approve proposal because validation failed: ${validation.blockingErrors.join('; ')}`);
    }

    const now = new Date().toISOString();
    this.registry.updateFixProposalState(proposalId, {
      status: 'APPROVED',
      approvedBy: actor,
      approvedAt: now,
      rejectedBy: null,
      rejectedAt: null,
      rejectionReason: null,
    });
    this.registry.appendFixHistory({
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      action: 'APPROVED',
      actor,
      details: `Explicitly approved proposal "${proposal.title}" for controlled execution.`,
    });
    return this.registry.getFixProposal(proposalId)!;
  }

  public applyProposal(
    projectRoot: string,
    proposalId: string,
    actor: string,
    authorizationRef: string,
  ): FixExecutionRecord {
    return this.executor.applyProposal(projectRoot, proposalId, actor, authorizationRef);
  }

  public rollbackExecution(
    projectRoot: string,
    executionId: string,
    actor: string,
    options?: { reason?: string; forceOverwriteUserEdits?: boolean },
  ): FixExecutionRecord {
    return this.executor.rollbackExecution(projectRoot, executionId, actor, options);
  }

  /**
   * Re-runs real project scan & lifecycle verification to prove whether the
   * original finding was actually resolved and whether any new issues appeared.
   * Never marks a finding resolved merely because a patch was applied.
   */
  public verifyExecution(
    projectRoot: string,
    executionId: string,
    actor = 'fix-verifier',
  ): { execution: FixExecutionRecord; report: FixVerificationReport } {
    const exec = this.registry.getFixExecution(executionId);
    if (!exec) throw new Error(`Fix execution not found: ${executionId}`);
    if (exec.status !== 'APPLIED') {
      throw new Error(`Only APPLIED executions can be verified (current status: ${exec.status}).`);
    }

    const project = this.registry.ensureProject(projectRoot);
    const beforeOpenIds = new Set(
      this.lifecycle
        .getFindingSummaries(project.id)
        .filter((f) => f.lifecycleState !== 'CLOSED' && !f.notObservedInLatestScan)
        .map((f) => f.id),
    );

    const scanResult = this.lifecycle.runFullScanAndLifecycle(projectRoot, {
      scanMode: 'FULL',
      autoInvestigate: false,
      actor,
    });

    const afterFindings = this.lifecycle.getFindingSummaries(project.id);
    const original = afterFindings.find((f) => f.id === exec.findingId);
    const originalFindingResolved = Boolean(original && original.notObservedInLatestScan);

    const openAfter = afterFindings.filter((f) => f.lifecycleState !== 'CLOSED' && !f.notObservedInLatestScan);
    const newlyIntroducedIssues = openAfter
      .filter((f) => !beforeOpenIds.has(f.id))
      .map((f) => ({
        id: f.id,
        ruleId: f.ruleId,
        severity: f.severity,
        filePath: f.filePath,
        line: f.line,
        message: f.message,
      }));

    // Also run LifecycleEngine verification check to keep the existing registry records synchronized
    let verificationRunId: string | null = null;
    try {
      const lifecycleVerif = this.lifecycle.verifyFinding(projectRoot, exec.findingId, actor);
      verificationRunId = lifecycleVerif.verificationRunId;
    } catch {
      // Verification record may be skipped if finding is in a non-verifiable transition state; scan results remain authoritative
    }

    const overallStatus: FixVerificationReport['overallStatus'] =
      newlyIntroducedIssues.length > 0
        ? 'REGRESSION_DETECTED'
        : originalFindingResolved
          ? 'VERIFIED_RESOLVED'
          : 'STILL_PRESENT';

    const summary =
      overallStatus === 'VERIFIED_RESOLVED'
        ? `Post-fix re-scan confirmed the original finding is no longer observed and zero new issues were introduced (${openAfter.length} unrelated finding(s) remain).`
        : overallStatus === 'REGRESSION_DETECTED'
          ? `Post-fix re-scan detected ${newlyIntroducedIssues.length} newly introduced issue(s). Review or roll back this change.`
          : `Patch was applied, but the original finding is still observed in the latest scan. Do not close this finding.`;

    const report: FixVerificationReport = {
      verifiedAt: new Date().toISOString(),
      scanId: scanResult.scanId,
      originalFindingId: exec.findingId,
      originalFindingResolved,
      remainingFindingsCount: openAfter.length,
      newlyIntroducedIssues,
      overallStatus,
      summary,
    };

    this.registry.updateFixExecution(executionId, {
      verificationRunId,
      verificationReport: report,
    });
    this.registry.appendFixHistory({
      projectId: exec.projectId,
      findingId: exec.findingId,
      proposalId: exec.proposalId,
      executionId,
      action: 'VERIFIED',
      actor,
      details: summary,
      metadata: {
        overallStatus,
        originalFindingResolved,
        newlyIntroducedCount: newlyIntroducedIssues.length,
        scanId: scanResult.scanId,
      },
    });

    const updated = this.registry.getFixExecution(executionId)!;
    return { execution: updated, report };
  }
}
