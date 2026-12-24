import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { EntitlementManager } from './entitlements.js';
import { computeLineDiff, FixEngine, FixValidator } from './fix-engine/index.js';
import { buildDetailedInvestigation } from './investigation-details.js';
import { LifecycleEngine } from './lifecycle.js';
import { hashNormalizedContent } from './platform.js';
import { IntegrityRegistry } from './registry.js';
import { SecurityTierManager } from './security-tiers.js';
import { FixProposal } from './types.js';

export interface RemediationTestResult {
  id: string;
  title: string;
  passed: boolean;
  details: string;
  durationMs: number;
}

function withTempFixture(
  name: string,
  files: Record<string, string>,
  fn: (dir: string) => void,
): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `apidacs-rem-${name}-`));
  try {
    for (const [rel, content] of Object.entries(files)) {
      const target = path.join(dir, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, 'utf8');
    }
    fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function assert(cond: unknown, message: string): void {
  if (!cond) throw new Error(message);
}

export function runRemediationTestSuite(): {
  executedAt: string;
  total: number;
  passed: number;
  failed: number;
  results: RemediationTestResult[];
} {
  const results: RemediationTestResult[] = [];

  function run(id: string, title: string, fn: () => string): void {
    const start = Date.now();
    try {
      const details = fn();
      results.push({ id, title, passed: true, details, durationMs: Date.now() - start });
    } catch (err) {
      results.push({
        id,
        title,
        passed: false,
        details: (err as Error).message,
        durationMs: Date.now() - start,
      });
    }
  }

  run('REM-01', 'Finding-to-investigation link returns real source context & non-executable guidance', () => {
    let detailMsg = '';
    withTempFixture(
      'inv-link',
      {
        'src/shared.ts': 'export function formatVal(v: string): string {\n  return v.trim();\n}\n',
        'src/service.ts':
          "import { formatVal } from './shared.js';\n// @ts-ignore legacy mismatch\nexport function runService(input: string): string {\n  return formatVal(input);\n}\n",
      },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir, { autoInvestigate: true });
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION');
        assert(finding, 'Expected DIAGNOSTIC_SUPPRESSION finding');

        const detail = buildDetailedInvestigation(reg, dir, finding!);
        assert(detail.findingId === finding!.id, 'Investigation must reference exact findingId');
        assert(detail.sourceContext !== null, 'Expected real source context lines');
        assert(
          detail.sourceContext!.lines.some((l) => l.content.includes('@ts-ignore') && l.isTarget),
          'Target source line must contain actual @ts-ignore line',
        );
        assert(detail.explanatoryRemediation.isExecutableFix === false, 'Investigation guidance must not pretend to be executable');
        assert(detail.supportingEvidence.length > 0, 'Expected real registry evidence records');
        reg.close();
        detailMsg = `Linked ${finding!.id} to real lines ${detail.sourceContext!.startLine}-${detail.sourceContext!.endLine} with ${detail.supportingEvidence.length} evidence record(s).`;
      },
    );
    return detailMsg;
  });

  run('REM-02', 'Root-cause & upstream/downstream dependency analysis reflects real graph edges', () => {
    let detailMsg = '';
    withTempFixture(
      'deps',
      {
        'src/a.ts': "import { b } from './b.js';\nexport function a(): number { return b() + 1; }\n",
        'src/b.ts': "import { a } from './a.js';\nexport function b(): number { return a() - 1; }\n",
      },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir, { autoInvestigate: true });
        const proj = reg.ensureProject(dir);
        const cycle = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'CIRCULAR_DEPENDENCY');
        assert(cycle, 'Expected CIRCULAR_DEPENDENCY finding');

        const detail = buildDetailedInvestigation(reg, dir, cycle!);
        assert(
          detail.upstreamDependencies.length > 0 || detail.downstreamDependencies.length > 0,
          'Expected real upstream or downstream dependency edges for circular dependency',
        );
        assert(detail.rootCauseInvestigation.length > 20, 'Expected populated root-cause investigation');
        reg.close();
        detailMsg = `Upstream=${detail.upstreamDependencies.length}, downstream=${detail.downstreamDependencies.length}, related=${detail.relatedFindings.length}.`;
      },
    );
    return detailMsg;
  });

  run('REM-03', 'Fix proposal generation is read-only and produces real context without modifying source', () => {
    let detailMsg = '';
    withTempFixture(
      'gen-readonly',
      {
        'src/suppress.ts': '// @ts-ignore temporary\nexport const answer: number = 42;\n',
      },
      (dir) => {
        const target = path.join(dir, 'src/suppress.ts');
        const beforeContent = fs.readFileSync(target, 'utf8');
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION')!;

        const fixEngine = new FixEngine(reg, lifecycle);
        const bundle = fixEngine.generateProposalsForFinding(dir, finding.id, 'selftest');
        assert(bundle.proposals.length >= 1, 'Expected at least 1 proposal');
        const prop = bundle.proposals[0];
        assert(prop.id && prop.findingId === finding.id, 'Proposal must have unique ID linked to finding');
        assert(prop.originalContext.includes('@ts-ignore'), 'Original context must come from real file');
        assert(prop.proposedReplacement.includes('@ts-expect-error'), 'Replacement should use @ts-expect-error');
        assert(prop.validationStatus === 'VALID', `Expected VALID status, got ${prop.validationStatus}`);
        assert(fs.readFileSync(target, 'utf8') === beforeContent, 'Proposal generation must NEVER modify source files');
        reg.close();
        detailMsg = `Generated valid proposal ${prop.id} (${prop.riskLevel} risk); source file untouched.`;
      },
    );
    return detailMsg;
  });

  run('REM-04', 'Ambiguous/unsupported issues return manual guidance; stale & invalid syntax proposals are rejected', () => {
    let detailMsg = '';
    withTempFixture(
      'invalid-ambiguous',
      {
        'src/a.ts': "import { b } from './b.js';\nexport function a(): number { return b(); }\n",
        'src/b.ts': "import { a } from './a.js';\nexport function b(): number { return a(); }\n",
        'src/sample.ts': 'export const ok = 1;\n',
      },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const cycle = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'CIRCULAR_DEPENDENCY')!;
        const fixEngine = new FixEngine(reg, lifecycle);
        const cycleBundle = fixEngine.generateProposalsForFinding(dir, cycle.id, 'selftest');
        assert(
          cycleBundle.proposals.every((p) => p.manualInterventionRequired && p.validationStatus === 'MANUAL_REQUIRED'),
          'Ambiguous circular dependency must require manual intervention',
        );

        // Stale hash detection
        const validator = new FixValidator();
        const origSample = fs.readFileSync(path.join(dir, 'src/sample.ts'), 'utf8');
        const staleProposal: FixProposal = {
          ...cycleBundle.proposals[0],
          id: 'fixp_stale_test',
          manualInterventionRequired: false,
          changes: [
            {
              filePath: 'src/sample.ts',
              originalSha256: 'deadbeef00000000',
              proposedSha256: hashNormalizedContent('export const ok = 2;\n'),
              originalContext: origSample,
              proposedContent: 'export const ok = 2;\n',
              startLine: 1,
              endLine: 1,
              hunks: [],
              unifiedDiff: '',
              additions: 1,
              deletions: 1,
            },
          ],
        };
        const staleRes = validator.validateProposal(dir, staleProposal);
        assert(!staleRes.valid && staleRes.status === 'STALE', `Expected STALE, got ${staleRes.status}`);

        // Invalid syntax rejection
        const badSyntaxProposal: FixProposal = {
          ...staleProposal,
          id: 'fixp_syntax_test',
          changes: [
            {
              ...staleProposal.changes[0],
              originalSha256: hashNormalizedContent(origSample),
              proposedContent: 'export const ok = {{{ broken syntax;\n',
            },
          ],
        };
        const badSyntaxRes = validator.validateProposal(dir, badSyntaxProposal);
        assert(!badSyntaxRes.valid && badSyntaxRes.status === 'INVALID', `Expected INVALID for syntax error, got ${badSyntaxRes.status}`);

        reg.close();
        detailMsg = 'Manual fallback enforced for cycle; STALE hash and invalid AST syntax both blocked.';
      },
    );
    return detailMsg;
  });

  run('REM-05', 'Diff generation produces accurate line numbers, hunks, and unified patch text', () => {
    const oldText = 'const a = 1;\n// @ts-ignore old\nconst b = 2;\n';
    const newText = 'const a = 1;\n// @ts-expect-error old\nconst b = 2;\n';
    const diff = computeLineDiff('src/example.ts', oldText, newText, 1);
    assert(diff.additions === 1 && diff.deletions === 1, `Expected +1/-1, got +${diff.additions}/-${diff.deletions}`);
    assert(diff.unifiedDiff.includes('--- a/src/example.ts') && diff.unifiedDiff.includes('+++ b/src/example.ts'), 'Missing unified header');
    assert(diff.unifiedDiff.includes('-// @ts-ignore old'), 'Missing removed line');
    assert(diff.unifiedDiff.includes('+// @ts-expect-error old'), 'Missing added line');
    return `Computed +${diff.additions}/-${diff.deletions} diff with ${diff.hunks.length} hunk(s).`;
  });

  run('REM-06', 'Authorization enforcement blocks unapproved apply and invalid Level 3 tokens', () => {
    let detailMsg = '';
    withTempFixture(
      'auth-enforce',
      { 'src/file.ts': '// @ts-ignore\nexport const x = 1;\n' },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION')!;
        const fixEngine = new FixEngine(reg, lifecycle);
        const prop = fixEngine.generateProposalsForFinding(dir, finding.id).proposals[0];

        // 1. Applying unapproved proposal must throw
        let threwUnapproved = false;
        try {
          fixEngine.applyProposal(dir, prop.id, 'tester', 'level3:tester');
        } catch {
          threwUnapproved = true;
        }
        assert(threwUnapproved, 'FixExecutor must reject unapproved proposal');

        // 2. Empty authorization reference must throw even after approval
        fixEngine.approveProposal(dir, prop.id, 'tester');
        let threwNoAuth = false;
        try {
          fixEngine.applyProposal(dir, prop.id, 'tester', '');
        } catch {
          threwNoAuth = true;
        }
        assert(threwNoAuth, 'FixExecutor must reject missing authorization reference');

        // 3. SecurityTierManager rejects forged bearer token
        const sec = new SecurityTierManager(dir);
        assert(sec.verifyBearerHeader('Bearer forged.token') === null, 'Forged Level 3 token must be rejected');
        sec.close();
        reg.close();
        detailMsg = 'Blocked unapproved apply, missing auth ref, and forged Level 3 token.';
      },
    );
    return detailMsg;
  });

  run('REM-07', 'Workspace path restrictions block traversal, absolute paths, and protected internal dirs', () => {
    let detailMsg = '';
    withTempFixture(
      'path-restrict',
      { 'src/ok.ts': 'export const ok = 1;\n' },
      (dir) => {
        const validator = new FixValidator();
        const base: FixProposal = {
          id: 'fixp_path',
          projectId: 'p1',
          findingId: 'f1',
          providerId: 't',
          title: 't',
          category: 'CONFIGURATION_ERROR',
          affectedFiles: [],
          changes: [],
          originalContext: '',
          proposedReplacement: '',
          unifiedDiff: '',
          explanation: '',
          expectedOutcome: '',
          potentialSideEffects: [],
          dependentComponents: [],
          riskLevel: 'HIGH',
          confidenceScore: 0.5,
          validationStatus: 'PENDING',
          validationResult: null,
          manualInterventionRequired: false,
          manualGuidance: null,
          status: 'PROPOSED',
          approvedBy: null,
          approvedAt: null,
          rejectedBy: null,
          rejectedAt: null,
          rejectionReason: null,
          createdAt: '',
          updatedAt: '',
        };

        for (const badPath of ['../outside.ts', '/etc/passwd', '.git/config', '.apidacs/registry.db']) {
          const res = validator.validateProposal(dir, {
            ...base,
            changes: [
              {
                filePath: badPath,
                originalSha256: 'abc',
                proposedSha256: 'def',
                originalContext: 'a',
                proposedContent: 'b',
                startLine: 1,
                endLine: 1,
                hunks: [],
                unifiedDiff: '',
                additions: 1,
                deletions: 1,
              },
            ],
          });
          assert(!res.valid && res.status === 'INVALID', `Expected path "${badPath}" to be rejected`);
        }
        detailMsg = 'Blocked ../ traversal, absolute /etc/passwd, .git/, and .apidacs/ targets.';
      },
    );
    return detailMsg;
  });

  run('REM-08', 'Authorized fix execution writes exact patch, creates backup, and preserves unrelated files', () => {
    let detailMsg = '';
    withTempFixture(
      'exec-apply',
      {
        'src/target.ts': '// @ts-ignore test\nexport const val: number = 7;\n',
        'src/untouched.ts': 'export const untouched = true;\n',
      },
      (dir) => {
        const targetPath = path.join(dir, 'src/target.ts');
        const untouchedPath = path.join(dir, 'src/untouched.ts');
        const origTarget = fs.readFileSync(targetPath, 'utf8');
        const origUntouched = fs.readFileSync(untouchedPath, 'utf8');

        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION')!;
        const fixEngine = new FixEngine(reg, lifecycle);
        const prop = fixEngine.generateProposalsForFinding(dir, finding.id).proposals[0];

        fixEngine.approveProposal(dir, prop.id, 'lead-dev');
        const exec = fixEngine.applyProposal(dir, prop.id, 'lead-dev', 'level3:lead-dev:verified');

        assert(exec.status === 'APPLIED', `Expected APPLIED, got ${exec.status}`);
        assert(fs.readFileSync(targetPath, 'utf8').includes('@ts-expect-error'), 'Target file was not patched');
        assert(fs.readFileSync(untouchedPath, 'utf8') === origUntouched, 'Unrelated file was altered');
        assert(exec.backups[0].originalContent === origTarget, 'Backup snapshot must match exact original content');

        const hist = reg.listFixHistoryForFinding(finding.id);
        assert(hist.some((h) => h.action === 'APPROVED') && hist.some((h) => h.action === 'APPLIED'), 'Missing history records');
        reg.close();
        detailMsg = `Applied ${exec.id} with exact backup snapshot; unrelated file intact.`;
      },
    );
    return detailMsg;
  });

  run('REM-09', 'Rollback restores exact original bytes and refuses to overwrite later unrelated user edits', () => {
    let detailMsg = '';
    withTempFixture(
      'rollback',
      { 'src/rb.ts': '// @ts-ignore rb\nexport const n = 5;\n' },
      (dir) => {
        const target = path.join(dir, 'src/rb.ts');
        const orig = fs.readFileSync(target, 'utf8');

        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION')!;
        const fixEngine = new FixEngine(reg, lifecycle);
        const prop = fixEngine.generateProposalsForFinding(dir, finding.id).proposals[0];

        fixEngine.approveProposal(dir, prop.id, 'dev');
        const exec = fixEngine.applyProposal(dir, prop.id, 'dev', 'level3:dev');

        // Simulate unrelated user edit after apply — rollback MUST refuse without force
        const patched = fs.readFileSync(target, 'utf8');
        fs.writeFileSync(target, `${patched}// user edit\n`, 'utf8');
        let blockedUserEdit = false;
        try {
          fixEngine.rollbackExecution(dir, exec.id, 'dev');
        } catch {
          blockedUserEdit = true;
        }
        assert(blockedUserEdit, 'Rollback must block silently overwriting subsequent user edits');

        // Restore exact post-apply content and roll back cleanly
        fs.writeFileSync(target, patched, 'utf8');
        const rb = fixEngine.rollbackExecution(dir, exec.id, 'dev', { reason: 'clean revert' });
        assert(rb.status === 'ROLLED_BACK', 'Execution must be marked ROLLED_BACK');
        assert(fs.readFileSync(target, 'utf8') === orig, 'Rollback must restore byte-for-byte original content');
        reg.close();
        detailMsg = 'Protected post-apply user edit; clean rollback restored exact original bytes.';
      },
    );
    return detailMsg;
  });

  run('REM-10', 'Post-fix verification re-scans workspace and distinguishes resolved vs still-present issues', () => {
    let detailMsg = '';
    withTempFixture(
      'verify-resolved',
      {
        'src/feature.test.ts':
          "import assert from 'node:assert/strict';\nimport { it } from 'node:test';\nit.skip('handles calc', () => {\n  assert.strictEqual(1 + 1, 2);\n});\n",
      },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'SKIPPED_TEST');
        assert(finding, 'Expected SKIPPED_TEST finding');

        const fixEngine = new FixEngine(reg, lifecycle);
        const prop = fixEngine.generateProposalsForFinding(dir, finding!.id).proposals.find((p) => !p.manualInterventionRequired);
        assert(prop, 'Expected auto-applicable unskip proposal');
        fixEngine.approveProposal(dir, prop!.id, 'qa');
        const exec = fixEngine.applyProposal(dir, prop!.id, 'qa', 'level3:qa');

        // Applying alone must NOT mark the finding closed
        const mid = lifecycle.getFindingSummaries(proj.id).find((f) => f.id === finding!.id)!;
        assert(mid.lifecycleState !== 'CLOSED', 'Applying a fix must not auto-close a finding');

        // Real re-scan proves resolution
        const { report } = fixEngine.verifyExecution(dir, exec.id, 'qa');
        assert(report.originalFindingResolved === true, `Expected resolved=true after unskip, got ${report.originalFindingResolved}`);
        assert(report.overallStatus === 'VERIFIED_RESOLVED', `Expected VERIFIED_RESOLVED, got ${report.overallStatus}`);
        reg.close();
      },
    );

    withTempFixture(
      'verify-still-present',
      {
        'src/noassert.test.ts':
          "import { it } from 'node:test';\nit.skip('no assertion', () => {\n  const x = 1 + 1;\n  if (x !== 2) throw new Error('bad');\n});\n",
      },
      (dir) => {
        const reg = new IntegrityRegistry(dir);
        const lifecycle = new LifecycleEngine(reg);
        lifecycle.runFullScanAndLifecycle(dir);
        const proj = reg.ensureProject(dir);
        const finding = lifecycle.getFindingSummaries(proj.id).find((f) => f.ruleId === 'SKIPPED_TEST')!;
        const fixEngine = new FixEngine(reg, lifecycle);
        const prop = fixEngine.generateProposalsForFinding(dir, finding.id).proposals.find((p) => !p.manualInterventionRequired)!;
        fixEngine.approveProposal(dir, prop.id, 'qa');
        const exec = fixEngine.applyProposal(dir, prop.id, 'qa', 'level3:qa');
        const { report } = fixEngine.verifyExecution(dir, exec.id, 'qa');
        assert(report.originalFindingResolved === false, 'Test without assertions must not falsely report resolved');
        assert(report.overallStatus === 'STILL_PRESENT', `Expected STILL_PRESENT, got ${report.overallStatus}`);
        reg.close();
        detailMsg = 'Re-scan proved asserted test VERIFIED_RESOLVED and unasserted test STILL_PRESENT.';
      },
    );
    return detailMsg;
  });

  run('REM-11', 'Centralized tier entitlements enforce FREE, PAID_TIER_1, and PAID_TIER_2 capabilities accurately', () => {
    const free = new EntitlementManager({ tier: 'FREE' });
    const t1 = new EntitlementManager({ tier: 'PAID_TIER_1' });
    const t2 = new EntitlementManager({ tier: 'PAID_TIER_2' });

    assert(free.hasCapability('FREE_AUDIT') === true, 'FREE must allow FREE_AUDIT');
    assert(free.hasCapability('DETAILED_INVESTIGATION') === false, 'FREE must block DETAILED_INVESTIGATION');
    assert(free.hasCapability('SUGGESTED_FIX_GENERATION') === false, 'FREE must block SUGGESTED_FIX_GENERATION');
    assert(free.hasCapability('REMEDIATION_EXECUTION') === false, 'FREE must block REMEDIATION_EXECUTION');

    assert(t1.hasCapability('DETAILED_INVESTIGATION') === true, 'PAID_TIER_1 must allow DETAILED_INVESTIGATION');
    assert(t1.hasCapability('DEPENDENCY_IMPACT_ANALYSIS') === true, 'PAID_TIER_1 must allow DEPENDENCY_IMPACT_ANALYSIS');
    assert(t1.hasCapability('SUGGESTED_FIX_GENERATION') === false, 'PAID_TIER_1 must block SUGGESTED_FIX_GENERATION');
    assert(t1.hasCapability('REMEDIATION_EXECUTION') === false, 'PAID_TIER_1 must block REMEDIATION_EXECUTION');

    assert(t2.hasCapability('SUGGESTED_FIX_GENERATION') === true, 'PAID_TIER_2 must allow SUGGESTED_FIX_GENERATION');
    assert(t2.hasCapability('REMEDIATION_EXECUTION') === true, 'PAID_TIER_2 must allow REMEDIATION_EXECUTION');
    assert(t2.hasCapability('POST_REMEDIATION_VERIFICATION') === true, 'PAID_TIER_2 must allow POST_REMEDIATION_VERIFICATION');
    assert(free.getStatus().billingConfigured === false, 'Must honestly report billing is not configured');

    return 'Verified capability matrices across FREE, PAID_TIER_1, and PAID_TIER_2 with honest billing status.';
  });

  const passed = results.filter((r) => r.passed).length;
  return {
    executedAt: new Date().toISOString(),
    total: results.length,
    passed,
    failed: results.length - passed,
    results,
  };
}

// Allow direct CLI execution via `npx tsx src/apidacs/remediation-selftest.ts`
if (import.meta.url === `file://${process.argv[1]}`) {
  const out = runRemediationTestSuite();
  for (const r of out.results) {
    console.log(`${r.passed ? 'PASS' : 'FAIL'} [${r.id}] ${r.title} (${r.durationMs}ms) — ${r.details}`);
  }
  console.log(`\nRemediation Suite: ${out.passed}/${out.total} passed, ${out.failed} failed.`);
  if (out.failed > 0) process.exit(1);
}
