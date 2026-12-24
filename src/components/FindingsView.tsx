import {
  CheckCircle2,
  ChevronRight,
  Code2,
  FileSearch,
  GitBranch,
  Lock,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FindingDetailPayload, FindingItem } from '../types/apidacs';
import { SuggestedFixesPanel } from './SuggestedFixesPanel';

interface FindingsViewProps {
  findings: FindingItem[];
  onRefresh: () => Promise<void>;
  level3Token: string | null;
  level3Unlocked: boolean;
  onRequestLevel3Unlock: (notice?: string) => void;
}

type PendingConfirmation =
  | { type: 'approve'; planId: string; scope: string; proposed: string }
  | { type: 'close'; findingId: string; rationale: string };

function severityColor(sev: string): string {
  switch (sev) {
    case 'CRITICAL':
    case 'HIGH':
      return 'text-red-700 dark:text-red-400 font-semibold';
    case 'MEDIUM':
      return 'text-amber-700 dark:text-amber-400 font-medium';
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

export function FindingsView({
  findings,
  onRefresh,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
}: FindingsViewProps) {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<'ALL' | 'OPEN' | 'CLOSED' | 'STALE'>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(findings[0]?.id || null);
  const [detail, setDetail] = useState<FindingDetailPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionStatus, setActionStatus] = useState<string | null>(null);
  const [proposedChanges, setProposedChanges] = useState('');
  const [approverName, setApproverName] = useState('lead-engineer');
  const [dispositionChoice, setDispositionChoice] = useState('FIX_REQUIRED');
  const [classificationChoice, setClassificationChoice] = useState('DISCONNECTED_DATA_FLOW');
  const [rationaleInput, setRationaleInput] = useState('');
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);
  const [confirmChecked, setConfirmChecked] = useState(false);

  const filtered = findings.filter((f) => {
    if (stateFilter === 'OPEN' && f.lifecycleState === 'CLOSED') return false;
    if (stateFilter === 'CLOSED' && f.lifecycleState !== 'CLOSED') return false;
    if (stateFilter === 'STALE' && f.evidenceFreshness !== 'STALE' && f.lifecycleState !== 'STALE') return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        f.ruleId.toLowerCase().includes(q) ||
        f.filePath.toLowerCase().includes(q) ||
        (f.symbol || '').toLowerCase().includes(q) ||
        f.message.toLowerCase().includes(q)
      );
    }
    return true;
  });

  useEffect(() => {
    if (!selectedId && filtered.length > 0) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  async function loadDetail(id: string) {
    setLoadingDetail(true);
    setActionError(null);
    setPendingConfirmation(null);
    setConfirmChecked(false);
    try {
      const res = await fetch(`/api/findings/${encodeURIComponent(id)}`);
      if (res.ok) {
        const data = (await res.json()) as FindingDetailPayload;
        setDetail(data);
        if (data.finding.primaryClassification) {
          setClassificationChoice(data.finding.primaryClassification);
        }
        if (data.finding.disposition) {
          setDispositionChoice(data.finding.disposition);
        }
      }
    } finally {
      setLoadingDetail(false);
    }
  }

  useEffect(() => {
    if (selectedId) {
      void loadDetail(selectedId);
    } else {
      setDetail(null);
    }
  }, [selectedId]);

  async function runAction(
    url: string,
    body: Record<string, unknown>,
    successMsg: string,
    requiresLevel3 = false,
  ) {
    setActionError(null);
    setActionStatus(null);

    if (requiresLevel3 && (!level3Unlocked || !level3Token)) {
      onRequestLevel3Unlock('Level 3 protection active: unlock Level 3 authorization to perform remediation or gate actions.');
      return;
    }

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (requiresLevel3 && level3Token) {
        headers.Authorization = `Bearer ${level3Token}`;
      }
      const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'LEVEL_3_LOCKED') {
        onRequestLevel3Unlock(data.error || 'Level 3 remediation authorization required.');
        return;
      }
      if (!res.ok) {
        setActionError(data.error || 'Action failed');
        return;
      }
      setActionStatus(successMsg);
      setPendingConfirmation(null);
      setConfirmChecked(false);
      await onRefresh();
      if (selectedId) await loadDetail(selectedId);
    } catch (err) {
      setActionError((err as Error).message);
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left: Finding Register Table */}
      <section className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Authoritative Finding Register ({filtered.length})
            </h2>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              L1 Read-Only
            </span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by file, symbol, or rule..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-md focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
            {(['ALL', 'OPEN', 'CLOSED', 'STALE'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStateFilter(tab)}
                className={`flex-1 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  stateFilter === tab
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No findings match the current filter criteria.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-[680px] overflow-y-auto">
            {filtered.map((f) => {
              const isSelected = f.id === selectedId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedId(f.id)}
                  className={`w-full text-left p-4 transition-colors block ${
                    isSelected
                      ? 'bg-slate-100 dark:bg-slate-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={severityColor(f.severity)}>{f.severity}</span>
                    <span className="font-mono text-slate-600 dark:text-slate-400">{f.lifecycleState}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {f.ruleId} {f.symbol ? `· ${f.symbol}` : ''}
                  </div>
                  <div className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {f.filePath}:{f.line}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {f.hasDeepInvestigation !== false && (
                      <span className="text-sky-700 dark:text-sky-400">Investigation available</span>
                    )}
                    {typeof f.suggestedFixCount === 'number' && f.suggestedFixCount > 0 ? (
                      <span className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {f.suggestedFixCount} fix proposal{f.suggestedFixCount === 1 ? '' : 's'}
                      </span>
                    ) : f.hasSuggestedFixes !== false ? (
                      <span>Fixes (Tier 2)</span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Right: Lifecycle Inspector & Action Controls */}
      <section className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-6">
        {!selectedId || (!detail && !loadingDetail) ? (
          <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            Select a finding from the register to inspect its investigation evidence, remediation plan, approval gate, and history.
          </div>
        ) : loadingDetail && !detail ? (
          <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">Loading finding lifecycle record...</div>
        ) : detail ? (
          <>
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>{detail.finding.id}</span>
                <span aria-hidden="true">·</span>
                <span>State: {detail.finding.lifecycleState}</span>
                <span aria-hidden="true">·</span>
                <span>Freshness: {detail.finding.evidenceFreshness}</span>
                {detail.finding.reopenCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-red-700 dark:text-red-400 font-semibold">Reopened {detail.finding.reopenCount}x</span>
                  </>
                )}
              </div>
              <h2 className="mt-1.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {detail.finding.ruleId}
              </h2>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{detail.finding.message}</p>
              <div className="mt-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                {detail.finding.filePath}:{detail.finding.line}
                {detail.finding.notObservedInLatestScan && ' (Not observed in latest scan — awaiting validation)'}
              </div>

              {/* 7-Stage Developer Workflow Progression */}
              {(() => {
                const canInv = detail.entitlements?.capabilities.DETAILED_INVESTIGATION ?? false;
                const canFix = detail.entitlements?.capabilities.SUGGESTED_FIX_GENERATION ?? false;
                const proposals = detail.fixes?.proposals ?? [];
                const executions = detail.fixes?.executions ?? [];
                const hasInv = canInv && (detail.investigations.length > 0 || Boolean(detail.detailedInvestigation));
                const hasProposals = canFix && proposals.length > 0;
                const hasDiff = proposals.some((p) => p.changes.length > 0);
                const hasApproved = proposals.some((p) => p.status === 'APPROVED' || p.status === 'APPLIED');
                const hasApplied = executions.some((e) => e.status === 'APPLIED');
                const hasVerified = executions.some((e) => Boolean(e.verificationReport));

                const steps = [
                  { label: 'Finding', done: true },
                  { label: 'Investigate', done: hasInv },
                  { label: 'Suggested Fixes', done: hasProposals },
                  { label: 'Review Diff', done: hasDiff },
                  { label: 'Approve', done: hasApproved },
                  { label: 'Apply', done: hasApplied },
                  { label: 'Verify', done: hasVerified },
                ];

                return (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                    <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono">
                      {steps.map((step, i) => (
                        <div key={step.label} className="inline-flex items-center gap-1">
                          <span
                            className={`px-2 py-0.5 rounded border whitespace-nowrap ${
                              step.done
                                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold'
                                : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {step.label}
                          </span>
                          {i < steps.length - 1 && (
                            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                          )}
                        </div>
                      ))}
                    </div>
                    {detail.entitlements && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Active server tier: <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{detail.entitlements.tierName}</span>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {actionError && (
              <div className="p-3 border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 rounded-md text-xs text-red-800 dark:text-red-300">
                {actionError}
              </div>
            )}
            {actionStatus && (
              <div className="p-3 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 rounded-md text-xs text-emerald-800 dark:text-emerald-300">
                {actionStatus}
              </div>
            )}

            {/* Lifecycle Action Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!(detail.entitlements?.capabilities.DETAILED_INVESTIGATION ?? false)}
                onClick={() =>
                  void runAction(
                    `/api/findings/${encodeURIComponent(detail.finding.id)}/investigate`,
                    {},
                    'Completed 8-step read-only investigation.',
                    false,
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-45 whitespace-nowrap"
              >
                <FileSearch className="w-3.5 h-3.5" />
                <span>Re-Investigate (Tier 1 / L2 Safe)</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  void runAction(
                    `/api/findings/${encodeURIComponent(detail.finding.id)}/verify`,
                    {},
                    'Executed verification and baseline regression check.',
                    true,
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verify &amp; Check Regressions (L3)</span>
              </button>

              {detail.finding.lifecycleState !== 'CLOSED' ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!level3Unlocked) {
                      onRequestLevel3Unlock('Unlock Level 3 authorization before closing findings.');
                      return;
                    }
                    setConfirmChecked(false);
                    setPendingConfirmation({
                      type: 'close',
                      findingId: detail.finding.id,
                      rationale: rationaleInput || 'Closure criteria satisfied',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Formal Closure (L3)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    void runAction(
                      `/api/findings/${encodeURIComponent(detail.finding.id)}/reopen`,
                      { reason: 'Reopened via operator review' },
                      'Reopened finding into new investigation cycle.',
                      true,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-red-300 dark:border-red-900/70 text-red-700 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-950/40 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reopen Finding (L3)</span>
                </button>
              )}
            </div>

            {/* Level 2: Non-Invasive Investigation & Classification */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  01. Investigation &amp; Classification Evidence
                </h3>
                <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                  Level 2 · Non-Invasive
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border border-slate-200 dark:border-slate-800 rounded-md p-4 bg-slate-50 dark:bg-slate-800/60 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Classification</div>
                  <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                    {detail.finding.primaryClassification || 'UNCLASSIFIED'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Confidence</div>
                  <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                    {detail.finding.confidence || 'INSUFFICIENT'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Impact</div>
                  <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                    {detail.finding.impactCategory || 'UNKNOWN'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Disposition</div>
                  <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                    {detail.finding.disposition || 'PENDING'}
                  </div>
                </div>
              </div>

              {!(detail.entitlements?.capabilities.DETAILED_INVESTIGATION ?? false) ? (
                <div className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 rounded-md space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <Lock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>Detailed investigation requires Paid Tier 1</span>
                  </div>
                  <p>
                    Root-cause tracing, real source code context, upstream/downstream dependency impact, related findings, and explanatory remediation steps are unlocked in <strong>Paid Tier 1 — Investigation &amp; Findings</strong>.
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    {detail.entitlements?.billingNotice ||
                      'Automated billing is not configured in this build. Set APIDACS_ENTITLEMENT_TIER=PAID_TIER_1 on the server to enable detailed investigation.'}
                  </p>
                </div>
              ) : (
                <>
                  {detail.detailedInvestigation && (
                    <div className="space-y-3 text-xs">
                      <div className="p-3.5 border border-slate-200 dark:border-slate-800 rounded-md space-y-2">
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">Technical description</div>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {detail.detailedInvestigation.fullTechnicalDescription}
                          </p>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">Root-cause investigation</div>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {detail.detailedInvestigation.rootCauseInvestigation}
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">Why this matters</div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-400">{detail.detailedInvestigation.whyItMatters}</p>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">Severity &amp; confidence assessment</div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                              {detail.detailedInvestigation.severityAssessment.rationale} {detail.detailedInvestigation.confidenceAssessment.rationale}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Real Source Context */}
                      {detail.detailedInvestigation.sourceContext ? (
                        <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                          <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 flex items-center justify-between font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            <span className="inline-flex items-center gap-1.5">
                              <Code2 className="w-3.5 h-3.5" />
                              <span>{detail.detailedInvestigation.sourceContext.filePath} (lines {detail.detailedInvestigation.sourceContext.startLine}–{detail.detailedInvestigation.sourceContext.endLine})</span>
                            </span>
                            <span className="text-slate-500">
                              SHA-256: {detail.detailedInvestigation.sourceContext.fileSha256.slice(0, 10)}…
                            </span>
                          </div>
                          <div className="overflow-x-auto bg-slate-950 font-mono text-[11px] leading-5">
                            {detail.detailedInvestigation.sourceContext.lines.map((line) => (
                              <div
                                key={line.lineNumber}
                                className={`flex whitespace-pre ${
                                  line.isTarget ? 'bg-amber-950/60 text-amber-100' : 'text-slate-300'
                                }`}
                              >
                                <span className="w-10 px-2 text-right select-none text-slate-500 border-r border-slate-800 tabular-nums shrink-0">
                                  {line.lineNumber}
                                </span>
                                <span className="px-3">{line.content || ' '}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : detail.detailedInvestigation.sourceContextNote ? (
                        <div className="p-2.5 border border-slate-200 dark:border-slate-800 rounded text-slate-500 dark:text-slate-400">
                          {detail.detailedInvestigation.sourceContextNote}
                        </div>
                      ) : null}

                      {/* Upstream & Downstream Dependency Impact */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                          <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 w-full">
                            <GitBranch className="w-3.5 h-3.5" />
                            <span>Upstream dependents ({detail.detailedInvestigation.upstreamDependencies.length})</span>
                          </div>
                          {detail.detailedInvestigation.upstreamDependencies.length === 0 ? (
                            <div className="p-3 text-slate-500 dark:text-slate-400">No inbound dependency edges recorded.</div>
                          ) : (
                            <div className="max-h-36 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 font-mono text-[11px]">
                              {detail.detailedInvestigation.upstreamDependencies.map((d, idx) => (
                                <div key={idx} className="px-3 py-1.5">
                                  <div className="text-slate-800 dark:text-slate-200 truncate">{d.sourceLabel} → {d.targetLabel}</div>
                                  <div className="text-slate-500">{d.edgeType} · {d.filePath}:{d.line}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                          <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 w-full">
                            <GitBranch className="w-3.5 h-3.5" />
                            <span>Downstream dependencies ({detail.detailedInvestigation.downstreamDependencies.length})</span>
                          </div>
                          {detail.detailedInvestigation.downstreamDependencies.length === 0 ? (
                            <div className="p-3 text-slate-500 dark:text-slate-400">No outbound dependency edges recorded.</div>
                          ) : (
                            <div className="max-h-36 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 font-mono text-[11px]">
                              {detail.detailedInvestigation.downstreamDependencies.map((d, idx) => (
                                <div key={idx} className="px-3 py-1.5">
                                  <div className="text-slate-800 dark:text-slate-200 truncate">{d.sourceLabel} → {d.targetLabel}</div>
                                  <div className="text-slate-500">{d.edgeType} · {d.filePath}:{d.line}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Related findings & common causes */}
                      {(detail.detailedInvestigation.relatedFindings.length > 0 ||
                        detail.detailedInvestigation.possibleCommonCauses.length > 0) && (
                        <div className="p-3 border border-slate-200 dark:border-slate-800 rounded-md space-y-2">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            Related findings &amp; possible common causes
                          </div>
                          <ul className="list-disc pl-4 text-slate-600 dark:text-slate-400 space-y-0.5">
                            {detail.detailedInvestigation.possibleCommonCauses.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                          {detail.detailedInvestigation.relatedFindings.length > 0 && (
                            <div className="pt-1 flex flex-wrap gap-1.5 font-mono text-[11px]">
                              {detail.detailedInvestigation.relatedFindings.slice(0, 6).map((rf) => (
                                <button
                                  key={rf.id}
                                  type="button"
                                  onClick={() => setSelectedId(rf.id)}
                                  className="px-2 py-0.5 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                                >
                                  {rf.ruleId} · {rf.relationship}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Explanatory Remediation (Explicitly Non-Executable) */}
                      <div className="p-3.5 border border-sky-200 dark:border-sky-900/70 bg-sky-50/60 dark:bg-sky-950/30 rounded-md space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sky-900 dark:text-sky-200">
                            Recommended remediation approach
                          </span>
                          <span className="font-mono text-[10px] text-sky-800 dark:text-sky-300">
                            Explanatory only · Not an executable fix
                          </span>
                        </div>
                        <p className="text-sky-900/90 dark:text-sky-200/90">
                          {detail.detailedInvestigation.explanatoryRemediation.summary}
                        </p>
                        <ol className="list-decimal pl-4 space-y-0.5 text-sky-900/85 dark:text-sky-200/85">
                          {detail.detailedInvestigation.explanatoryRemediation.recommendedSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-1">
                          {detail.detailedInvestigation.explanatoryRemediation.caution}
                        </p>
                      </div>
                    </div>
                  )}

                  {detail.evidence.length > 0 && (
                    <div className="border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                      {detail.evidence.map((ev, idx) => (
                        <div key={idx} className="p-3 text-xs space-y-1">
                          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 font-mono">
                            <span>{String(ev.evidence_type)} · {String(ev.collection_method)}</span>
                            <span>{String(ev.stance)} ({String(ev.confidence)})</span>
                          </div>
                          <div className="text-slate-800 dark:text-slate-200">{String(ev.observation)}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Disposition Update Form */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                <select
                  value={classificationChoice}
                  onChange={(e) => setClassificationChoice(e.target.value)}
                  className="px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
                >
                  {[
                    'CONFIRMED_UNUSED',
                    'DISCONNECTED_DATA_FLOW',
                    'INCOMPLETE_IMPLEMENTATION',
                    'INDIRECTLY_CONSUMED',
                    'FRAMEWORK_MANAGED',
                    'EXTERNAL_CONTRACT',
                    'INTENTIONALLY_UNUSED',
                    'OBSOLETE',
                    'FALSE_POSITIVE',
                    'UNRESOLVED',
                  ].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={dispositionChoice}
                  onChange={(e) => setDispositionChoice(e.target.value)}
                  className="px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
                >
                  {[
                    'FIX_REQUIRED',
                    'REMOVE_APPROVED',
                    'RETAIN_INTENTIONAL',
                    'RETAIN_EXTERNAL',
                    'RETAIN_FRAMEWORK',
                    'FALSE_POSITIVE_ACCEPTED',
                    'NO_CHANGE_REQUIRED',
                    'FURTHER_INVESTIGATION',
                    'DEFERRED',
                  ].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    void runAction(
                      `/api/findings/${encodeURIComponent(detail.finding.id)}/disposition`,
                      {
                        classification: classificationChoice,
                        disposition: dispositionChoice,
                        confidence: 'HIGH',
                        rationale: rationaleInput || 'Reviewed in APIDACSI lifecycle console',
                      },
                      'Updated finding classification and disposition.',
                      false,
                    )
                  }
                  className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  Save Disposition
                </button>
              </div>
              <input
                type="text"
                value={rationaleInput}
                onChange={(e) => setRationaleInput(e.target.value)}
                placeholder="Documented rationale for disposition or closure..."
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-md focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
              />
            </div>

            {/* Paid Tier 2: Suggested Fixes & Controlled Remediation */}
            <SuggestedFixesPanel
              findingId={detail.finding.id}
              bundle={detail.fixes ?? null}
              entitlements={detail.entitlements}
              level3Token={level3Token}
              level3Unlocked={level3Unlocked}
              onRequestLevel3Unlock={onRequestLevel3Unlock}
              onChanged={async () => {
                await onRefresh();
                if (selectedId) await loadDetail(selectedId);
              }}
            />

            {/* Level 3: Protected Remediation Planning & Approval Gate */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  02. Remediation Plan &amp; Authorization Gate
                </h3>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                    level3Unlocked
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {level3Unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  <span>{level3Unlocked ? 'Level 3 · Unlocked' : 'Level 3 · Protected'}</span>
                </span>
              </div>

              {!level3Unlocked && (
                <div className="p-3.5 border border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                  <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
                    <span>
                      Findings and investigations are open and non-invasive. Creating, authorizing, verifying, or closing remediation requires Level 3 authorization.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestLevel3Unlock()}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
                  >
                    Unlock Level 3
                  </button>
                </div>
              )}

              {/* Explicit Safety Confirmation Dialog for Authorize / Close */}
              {pendingConfirmation && (
                <div className="p-4 border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 rounded-md space-y-3 text-xs">
                  <div className="font-semibold text-amber-900 dark:text-amber-200">
                    {pendingConfirmation.type === 'approve'
                      ? 'Level 3 Safety Check — Confirm Remediation Authorization'
                      : 'Level 3 Safety Check — Confirm Formal Finding Closure'}
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 space-y-1">
                    {pendingConfirmation.type === 'approve' ? (
                      <>
                        <div>Plan: <span className="font-mono">{pendingConfirmation.planId}</span></div>
                        <div>Scope: <span className="font-mono">{pendingConfirmation.scope}</span></div>
                        <div>Action: {pendingConfirmation.proposed}</div>
                      </>
                    ) : (
                      <>
                        <div>Finding: <span className="font-mono">{pendingConfirmation.findingId}</span></div>
                        <div>Rationale: {pendingConfirmation.rationale}</div>
                      </>
                    )}
                  </div>
                  <label className="flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={confirmChecked}
                      onChange={(e) => setConfirmChecked(e.target.checked)}
                    />
                    <span>I verified the blast radius, scope limits, and rollback plan for this Level 3 action.</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!confirmChecked}
                      onClick={() => {
                        if (pendingConfirmation.type === 'approve') {
                          void runAction(
                            `/api/remediation/${encodeURIComponent(pendingConfirmation.planId)}/approve`,
                            { approver: approverName, confirmed: true },
                            `Approved remediation plan ${pendingConfirmation.planId}.`,
                            true,
                          );
                        } else {
                          void runAction(
                            `/api/findings/${encodeURIComponent(pendingConfirmation.findingId)}/close`,
                            { rationale: pendingConfirmation.rationale, confirmed: true },
                            'Formally closed finding with immutable closure record.',
                            true,
                          );
                        }
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                    >
                      Confirm &amp; Execute
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingConfirmation(null);
                        setConfirmChecked(false);
                      }}
                      className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={proposedChanges}
                  onChange={(e) => setProposedChanges(e.target.value)}
                  placeholder="Proposed root-cause repair description..."
                  className="flex-1 px-3 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-md focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
                />
                <button
                  type="button"
                  onClick={() =>
                    void runAction(
                      `/api/findings/${encodeURIComponent(detail.finding.id)}/plan`,
                      { proposedChanges },
                      'Created 15-point remediation plan.',
                      true,
                    )
                  }
                  className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
                >
                  Create Remediation Plan (L3)
                </button>
              </div>

              {detail.plans.map((plan) => (
                <div key={String(plan.id)} className="border border-slate-200 dark:border-slate-800 rounded-md p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-mono text-slate-600 dark:text-slate-400">
                    <span>{String(plan.id)} (Rev {String(plan.revision)})</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{String(plan.status)}</span>
                  </div>
                  <div className="text-slate-800 dark:text-slate-200">{String(plan.proposed_changes)}</div>
                  <div className="text-slate-500 dark:text-slate-400">Scope: {String(plan.approval_scope)}</div>
                  {String(plan.status) === 'DRAFT' && (
                    <div className="pt-2 flex items-center gap-2">
                      <input
                        type="text"
                        value={approverName}
                        onChange={(e) => setApproverName(e.target.value)}
                        placeholder="Approver identity"
                        className="px-2.5 py-1 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!level3Unlocked) {
                            onRequestLevel3Unlock('Unlock Level 3 authorization to approve remediation plans.');
                            return;
                          }
                          setConfirmChecked(false);
                          setPendingConfirmation({
                            type: 'approve',
                            planId: String(plan.id),
                            scope: String(plan.approval_scope),
                            proposed: String(plan.proposed_changes),
                          });
                        }}
                        className="px-3 py-1 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 whitespace-nowrap"
                      >
                        Authorize Plan (L3)
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Verification & Closure Records */}
            {(detail.verificationResults.length > 0 || detail.closures.length > 0) && (
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  03. Verification &amp; Immutable Closure Evidence
                </h3>
                {detail.verificationResults.map((vr) => (
                  <div key={String(vr.id)} className="p-3 border border-slate-200 dark:border-slate-800 rounded-md text-xs flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono font-medium text-slate-900 dark:text-slate-100">
                        {String(vr.category)} · {String(vr.command)}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 mt-0.5">{String(vr.details)}</div>
                    </div>
                    <span className={Number(vr.passed) ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-red-700 dark:text-red-400 font-semibold'}>
                      {Number(vr.passed) ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                ))}
                {detail.closures.map((cl) => (
                  <div key={String(cl.id)} className="p-3 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 rounded-md text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Closure Record {String(cl.id)}</span>
                    </div>
                    <div className="text-emerald-900 dark:text-emerald-200">
                      {String(cl.final_classification)} / {String(cl.final_disposition)} — {String(cl.rationale)}
                    </div>
                    <div className="font-mono text-emerald-700 dark:text-emerald-400 truncate">
                      Hash: {String(cl.immutable_hash)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Append-Only Lifecycle History */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                04. Append-Only Audit History
              </h3>
              <div className="max-h-48 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                {detail.history.map((h) => (
                  <div key={String(h.id)} className="px-3 py-2 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div>
                      <span className="font-mono text-slate-900 dark:text-slate-100 font-medium">
                        {String(h.previous_state || 'INIT')} -&gt; {String(h.new_state)}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 ml-2">{String(h.action)}</span>
                      <span className="text-slate-600 dark:text-slate-400 ml-2">({String(h.reason)})</span>
                    </div>
                    <div className="font-mono text-slate-400 dark:text-slate-500 tabular-nums whitespace-nowrap">
                      {String(h.created_at)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}
