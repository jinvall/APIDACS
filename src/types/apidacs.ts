export type InteractionMode = 'guided' | 'console' | 'assistant';

export interface WorkspaceEntry {
  id: string;
  name: string;
  rootPath: string;
  sourceType: 'builtin' | 'host-path' | 'uploaded-folder' | 'git-repo';
  sourceLabel: string;
  isBuiltin: boolean;
  isCopiedManaged: boolean;
  createdAt: string;
}

export interface ScanConfigPayload {
  presetId: 'full-audit' | 'fast-incremental' | 'ui-dataflow' | 'custom';
  scopeMode: 'entire-workspace' | 'selected-paths';
  includedPaths: string[];
  excludedPatterns: string[];
  extensions: string[];
  scanMode: 'FULL' | 'INCREMENTAL';
  maxFileSizeKb: number;
  respectGitignore: boolean;
  followSymlinks: boolean;
  autoInvestigate: boolean;
  runCompilerCheck: boolean;
  generateDocs: boolean;
  analyzers: {
    astDataFlow: boolean;
    uiBackendWiring: boolean;
    circularDeps: boolean;
    suppressions: boolean;
    testIntegrity: boolean;
    pythonScanner: boolean;
  };
  customPresets: Array<{
    id: string;
    name: string;
    description: string;
    config: Omit<ScanConfigPayload, 'customPresets' | 'updatedAt'>;
    createdAt: string;
  }>;
  updatedAt: string;
}

export interface OverviewPayload {
  activeTarget: string;
  activeWorkspace: WorkspaceEntry;
  workspaces: WorkspaceEntry[];
  scanConfig: ScanConfigPayload;
  project: {
    id: string;
    name: string;
    rootPath: string;
    enforcementMode: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT';
  };
  git: {
    isGitRepo: boolean;
    branch: string;
    revision: string;
    dirty: boolean;
    changedFiles: string[];
  };
  compliance: {
    decision: 'PASS' | 'PASS_WITH_WARNINGS' | 'REVIEW_REQUIRED' | 'BLOCKED' | 'ANALYSIS_INCOMPLETE';
    exitCode: number;
    mode: string;
    evaluatedAt: string;
    summary: string;
    blockingReasons: string[];
    warnings: string[];
    reviewRequiredReasons: string[];
    incompleteReasons: string[];
    metrics: {
      totalFiles: number;
      totalVariables: number;
      totalFunctions: number;
      totalTypes: number;
      totalFeatures: number;
      totalEdges: number;
      openFindings: number;
      newRegressions: number;
      staleFindings: number;
      cyclesDetected: number;
    };
  };
  stateCounts: Record<string, number>;
  classificationCounts: Record<string, number>;
  recentScans: Array<{
    id: string;
    scan_mode: string;
    git_revision: string;
    git_branch: string;
    started_at: string;
    status: string;
    files_scanned: number;
    findings_count: number;
    summary: string;
  }>;
  artifacts: {
    cliBundlePath: string;
    cliBundleExists: boolean;
    cliBundleSizeBytes: number;
    nativeSeaBinaryPath: string;
    nativeSeaBinaryExists: boolean;
    nativeSeaBinarySizeBytes: number;
    installers: {
      universalZipExists: boolean;
      universalZipSizeBytes: number;
      debPackageExists: boolean;
      debPackageName: string | null;
      debPackageSizeBytes: number;
      iconsPresent: {
        windowsIco: boolean;
        macosIcns: boolean;
        linuxPng: boolean;
      };
    };
    releasePackages: {
      dirExists: boolean;
      version: string;
      artifacts: Array<{
        filename: string;
        platform: 'Linux' | 'Windows' | 'macOS' | 'Cross-Platform' | 'Manifest';
        sizeBytes: number;
        sha256: string;
      }>;
      sha256SumsExists: boolean;
      releaseNotesExists: boolean;
    };
    hostPlatform: {
      os: string;
      arch: string;
      nodeVersion: string;
      hostname: string;
    };
    targets: Array<{
      os: 'Windows' | 'macOS' | 'Linux';
      arch: string;
      binaryName: string;
      launcherCommand: string;
      seaTarget: string;
      status: string;
    }>;
  };
}

export type SigningProfile =
  | 'UNSIGNED'
  | 'CI_GPG_SIGNING'
  | 'CI_APPLE_NOTARIZATION'
  | 'CI_AUTHENTICODE';

export interface ReleaseIdentityConfig {
  version: string;
  maintainerName: string;
  maintainerEmail: string;
  bundleId: string;
  repository: string;
  defaultOperator: string;
  defaultApprover: string;
  signingProfile: SigningProfile;
  updatedAt: string;
}

export interface ReleaseSettingsPayload {
  config: ReleaseIdentityConfig;
  integrations: {
    geminiApiKeyConfigured: boolean;
    ciSigningSecretHint: string;
  };
}

export interface ChatMetaPayload {
  geminiConfigured: boolean;
  defaultModel: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
  models: Array<{
    id: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
    label: string;
    tier: 'Standard' | 'Fast' | 'Paid';
    bestFor: string;
  }>;
  roles: Array<{
    id: string;
    label: string;
    description: string;
    recommendedModel: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
  }>;
}

export interface FindingItem {
  id: string;
  projectId: string;
  analyzerId: string;
  ruleId: string;
  category: string;
  message: string;
  filePath: string;
  symbol: string | null;
  line: number;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  blocking: boolean;
  lifecycleState: string;
  primaryClassification: string | null;
  confidence: string | null;
  impactCategory: string | null;
  disposition: string | null;
  evidenceFreshness: string;
  firstSeenAt: string;
  lastSeenAt: string;
  notObservedInLatestScan: boolean;
  reopenCount: number;
  inBaseline: boolean;
  hasDeepInvestigation?: boolean;
  hasSuggestedFixes?: boolean;
  suggestedFixCount?: number;
}

export type ProductTier = 'FREE' | 'PAID_TIER_1' | 'PAID_TIER_2';

export type EntitlementCapability =
  | 'FREE_AUDIT'
  | 'DETAILED_INVESTIGATION'
  | 'DEPENDENCY_IMPACT_ANALYSIS'
  | 'SUGGESTED_FIX_GENERATION'
  | 'REMEDIATION_EXECUTION'
  | 'POST_REMEDIATION_VERIFICATION';

export interface EntitlementStatusPayload {
  currentTier: ProductTier;
  tierName: string;
  source: 'env' | 'override' | 'default';
  capabilities: Record<EntitlementCapability, boolean>;
  requiredTierForCapability: Record<EntitlementCapability, ProductTier>;
  tiers: Array<{
    id: ProductTier;
    name: string;
    tagline: string;
    capabilities: EntitlementCapability[];
    features: string[];
  }>;
  billingConfigured: boolean;
  billingNotice: string;
}

export interface FixDiffLine {
  type: 'context' | 'add' | 'remove';
  oldLineNumber: number | null;
  newLineNumber: number | null;
  content: string;
}

export interface FixDiffHunk {
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  lines: FixDiffLine[];
}

export interface FixFileChange {
  filePath: string;
  originalSha256: string;
  proposedSha256: string;
  originalContext: string;
  proposedContent: string;
  startLine: number;
  endLine: number;
  hunks: FixDiffHunk[];
  unifiedDiff: string;
  additions: number;
  deletions: number;
}

export interface FixValidationResult {
  status: 'PENDING' | 'VALID' | 'INVALID' | 'STALE' | 'MANUAL_REQUIRED' | 'APPLIED' | 'ROLLED_BACK';
  valid: boolean;
  checkedAt: string;
  checks: Array<{ name: string; passed: boolean; details: string }>;
  blockingErrors: string[];
  warnings: string[];
}

export interface FixProposalItem {
  id: string;
  projectId: string;
  findingId: string;
  providerId: string;
  title: string;
  category: string;
  affectedFiles: string[];
  changes: FixFileChange[];
  originalContext: string;
  proposedReplacement: string;
  unifiedDiff: string;
  explanation: string;
  expectedOutcome: string;
  potentialSideEffects: string[];
  dependentComponents: string[];
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  confidenceScore: number;
  validationStatus: FixValidationResult['status'];
  validationResult: FixValidationResult | null;
  manualInterventionRequired: boolean;
  manualGuidance: string | null;
  status: 'PROPOSED' | 'APPROVED' | 'REJECTED' | 'APPLIED' | 'ROLLED_BACK' | 'FAILED';
  approvedBy: string | null;
  approvedAt: string | null;
  rejectedBy: string | null;
  rejectedAt: string | null;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FixVerificationReportItem {
  verifiedAt: string;
  scanId: string;
  originalFindingId: string;
  originalFindingResolved: boolean;
  remainingFindingsCount: number;
  newlyIntroducedIssues: Array<{
    id: string;
    ruleId: string;
    severity: string;
    filePath: string;
    line: number;
    message: string;
  }>;
  overallStatus: 'VERIFIED_RESOLVED' | 'STILL_PRESENT' | 'REGRESSION_DETECTED';
  summary: string;
}

export interface FixExecutionItem {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string;
  actor: string;
  authorizationRef: string;
  status: 'APPLIED' | 'ROLLED_BACK' | 'FAILED';
  affectedFiles: string[];
  appliedAt: string;
  rolledBackAt: string | null;
  rolledBackBy: string | null;
  rollbackReason: string | null;
  verificationRunId: string | null;
  verificationReport: FixVerificationReportItem | null;
  errorMessage: string | null;
}

export interface FixHistoryEventItem {
  id: string;
  findingId: string;
  proposalId: string | null;
  executionId: string | null;
  action: string;
  actor: string;
  details: string;
  createdAt: string;
}

export interface FixBundlePayload {
  proposals: FixProposalItem[];
  executions: FixExecutionItem[];
  history: FixHistoryEventItem[];
}

export interface DetailedInvestigationPayload {
  findingId: string;
  generatedAt: string;
  fullTechnicalDescription: string;
  rootCauseInvestigation: string;
  location: {
    filePath: string;
    line: number;
    column: number;
    symbol: string | null;
  };
  sourceContext: {
    filePath: string;
    startLine: number;
    endLine: number;
    targetLine: number;
    fileSha256: string;
    lines: Array<{
      lineNumber: number;
      content: string;
      isTarget: boolean;
    }>;
  } | null;
  sourceContextNote: string | null;
  upstreamDependencies: Array<{
    direction: 'upstream' | 'downstream';
    sourceLabel: string;
    targetLabel: string;
    edgeType: string;
    filePath: string;
    line: number;
    confidence: string;
    discoveryMethod: string;
  }>;
  downstreamDependencies: Array<{
    direction: 'upstream' | 'downstream';
    sourceLabel: string;
    targetLabel: string;
    edgeType: string;
    filePath: string;
    line: number;
    confidence: string;
    discoveryMethod: string;
  }>;
  relatedFindings: Array<{
    id: string;
    ruleId: string;
    severity: string;
    filePath: string;
    line: number;
    symbol: string | null;
    relationship: string;
  }>;
  possibleCommonCauses: string[];
  severityAssessment: {
    severity: string;
    blocking: boolean;
    rationale: string;
  };
  confidenceAssessment: {
    level: string;
    rationale: string;
  };
  whyItMatters: string;
  supportingEvidence: Array<{
    id: string;
    evidenceType: string;
    collectionMethod: string;
    locationOrSymbol: string;
    observation: string;
    stance: string;
    confidence: string;
    limitations: string | null;
  }>;
  explanatoryRemediation: {
    isExecutableFix: false;
    summary: string;
    recommendedSteps: string[];
    caution: string;
  };
  impactRecords: Array<Record<string, unknown>>;
  investigationRuns: Array<Record<string, unknown>>;
}

export interface FindingDetailPayload {
  finding: FindingItem;
  entitlements?: EntitlementStatusPayload;
  investigations: Array<Record<string, unknown>>;
  evidence: Array<Record<string, unknown>>;
  impact: Array<Record<string, unknown>>;
  detailedInvestigation?: DetailedInvestigationPayload | null;
  fixes?: FixBundlePayload | null;
  plans: Array<Record<string, unknown>>;
  approvals: Array<Record<string, unknown>>;
  verifications: Array<Record<string, unknown>>;
  verificationResults: Array<Record<string, unknown>>;
  regressions: Array<Record<string, unknown>>;
  closures: Array<Record<string, unknown>>;
  history: Array<Record<string, unknown>>;
}

export interface SelfTestPayload {
  executedAt: string;
  platform: string;
  total: number;
  passed: number;
  failed: number;
  results: Array<{
    id: string;
    title: string;
    specRef: string;
    passed: boolean;
    isSyntheticFixture: boolean;
    details: string;
    durationMs: number;
  }>;
}

export interface DriveInfoItem {
  id: string;
  label: string;
  path: string;
  kind: 'workspace' | 'home' | 'root' | 'mount' | 'drive' | 'temp';
  filesystem?: string;
  totalBytes?: number;
  freeBytes?: number;
}

export interface FsEntryItem {
  name: string;
  path: string;
  kind: 'dir' | 'file';
  sizeBytes: number;
  modifiedAt: string;
  extension: string;
  isHidden: boolean;
  isProjectRoot: boolean;
}

export interface BrowseResultPayload {
  currentPath: string;
  parentPath: string | null;
  entries: FsEntryItem[];
  isProjectRoot: boolean;
  projectMarkers: string[];
}

export interface WorkspaceTreeNodeItem {
  name: string;
  relativePath: string;
  kind: 'dir' | 'file';
  sizeBytes?: number;
  extension?: string;
  children?: WorkspaceTreeNodeItem[];
}

export interface ScanPresetItem {
  id: 'full-audit' | 'fast-incremental' | 'ui-dataflow';
  name: string;
  description: string;
  patch: Partial<ScanConfigPayload>;
}

export interface ProcessingLogEntryItem {
  id?: string;
  scanId: string;
  seq: number;
  timestamp: string;
  phase:
    | 'DISCOVERY'
    | 'FILTERING'
    | 'PARSING'
    | 'DATA_FLOW'
    | 'DEPENDENCY_GRAPH'
    | 'LIFECYCLE'
    | 'INVESTIGATION'
    | 'DOCS'
    | 'GATE'
    | 'SYSTEM';
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  filePath?: string | null;
  durationMs?: number | null;
  message: string;
  details?: Record<string, unknown> | null;
}

export interface ScanRunItem {
  id: string;
  scan_mode: string;
  git_branch: string;
  git_revision: string;
  started_at: string;
  status: string;
  files_scanned: number;
  findings_count: number;
  summary: string;
}

export type SecurityTierLevel = 1 | 2 | 3;

export interface SecurityTierDescriptor {
  level: SecurityTierLevel;
  name: string;
  invasive: boolean;
  requiresUnlock: boolean;
  description: string;
  capabilities: string[];
}

export interface SecurityAuditRecord {
  id: string;
  tier: SecurityTierLevel;
  actor: string;
  action: string;
  targetId: string | null;
  outcome: 'ALLOWED' | 'BLOCKED' | 'SECURITY_EVENT';
  reason: string;
  createdAt: string;
}

export interface SecurityStatusPayload {
  tiers: SecurityTierDescriptor[];
  level3Protection: {
    passcodeSource: 'env' | 'claimed' | 'unclaimed';
    needsInitialClaim: boolean;
    unlocked: boolean;
    expiresAt: string | null;
    actor: string | null;
  };
  recentAudit: SecurityAuditRecord[];
}


