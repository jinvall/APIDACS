import { CheckCircle2, KeyRound, Lock, Shield, ShieldAlert, Unlock, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SecurityStatusPayload } from '../types/apidacs';

interface SecurityGateModalProps {
  open: boolean;
  status: SecurityStatusPayload | null;
  notice?: string | null;
  onClose: () => void;
  onAuthenticated: (token: string, nextStatus: SecurityStatusPayload) => void;
  onLocked: (nextStatus: SecurityStatusPayload) => void;
  level3Token: string | null;
}

export function SecurityGateModal({
  open,
  status,
  notice,
  onClose,
  onAuthenticated,
  onLocked,
  level3Token,
}: SecurityGateModalProps) {
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [operatorName, setOperatorName] = useState('lead-engineer');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const needsClaim = status?.level3Protection.needsInitialClaim ?? false;
  const unlocked = status?.level3Protection.unlocked ?? false;

  async function handleClaim(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (passcode.trim().length < 6) {
      setErrorMsg('Choose a passcode with at least 6 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setErrorMsg('Passcodes do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/security/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode, actor: operatorName.trim() || 'workspace-admin' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to set Level 3 passcode');
      setPasscode('');
      setConfirmPasscode('');
      onAuthenticated(data.token, data.status);
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUnlock(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!passcode.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/security/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode, actor: operatorName.trim() || 'workspace-operator' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to unlock Level 3');
      setPasscode('');
      onAuthenticated(data.token, data.status);
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLockNow() {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/security/lock', {
        method: 'POST',
        headers: level3Token ? { Authorization: `Bearer ${level3Token}` } : undefined,
      });
      const data = await res.json();
      if (res.ok && data.status) {
        onLocked(data.status);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="security-gate-title"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {unlocked ? (
              <Unlock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            )}
            <h2 id="security-gate-title" className="text-base font-semibold text-slate-900 dark:text-slate-100">
              3-Level Security Model &amp; Remediation Protection
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close security gate"
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {notice && (
            <div className="p-3 rounded-md border border-amber-200 dark:border-amber-900/70 bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200">
              {notice}
            </div>
          )}

          {/* 3 Security Levels Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(status?.tiers || []).map((tier) => {
              const isTier3 = tier.level === 3;
              return (
                <div
                  key={tier.level}
                  className={`p-4 rounded-md border text-xs space-y-2 ${
                    isTier3
                      ? 'border-amber-300 dark:border-amber-800/80 bg-amber-50/50 dark:bg-amber-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <span>Level {tier.level}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isTier3
                          ? unlocked
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {isTier3 ? (unlocked ? 'UNLOCKED' : 'PROTECTED') : 'NON-INVASIVE'}
                    </span>
                  </div>
                  <div className="font-medium text-slate-800 dark:text-slate-200">
                    {tier.name.replace(/^Level \d+ — /, '')}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{tier.description}</p>
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <div className="p-3 rounded-md border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 text-xs text-red-800 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          {/* Level 3 Authentication / Claim / Lock Controls */}
          {unlocked ? (
            <div className="p-4 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Level 3 Remediation Authorization Active</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-mono">
                  Operator: {status?.level3Protection.actor || 'authorized'} · Expires:{' '}
                  {status?.level3Protection.expiresAt
                    ? new Date(status.level3Protection.expiresAt).toLocaleTimeString()
                    : 'session'}
                </div>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleLockNow()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Level 3 Now</span>
              </button>
            </div>
          ) : needsClaim ? (
            <form onSubmit={handleClaim} className="p-5 border border-slate-200 dark:border-slate-800 rounded-md space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <KeyRound className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>First-Run Setup: Set Level 3 Remediation Passcode</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Findings and investigations remain open and read-only. Create a server-protected passcode to authorize high-impact remediation, closure, enforcement, or deletion actions.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={operatorName}
                  onChange={(e) => setOperatorName(e.target.value)}
                  placeholder="Operator identity"
                  className="px-3 py-2 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="New passcode (6+ chars)"
                  autoComplete="new-password"
                  className="px-3 py-2 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
                <input
                  type="password"
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Confirm passcode"
                  autoComplete="new-password"
                  className="px-3 py-2 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{submitting ? 'Claiming...' : 'Set Passcode & Unlock Level 3'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleUnlock} className="p-5 border border-slate-200 dark:border-slate-800 rounded-md space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Unlock Level 3 Remediation Authorization</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Enter your Level 3 passcode ({status?.level3Protection.passcodeSource === 'env' ? 'configured via server environment secret' : 'saved in server credential store'}) to unlock remediation and gate actions for this session.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={operatorName}
                  onChange={(e) => setOperatorName(e.target.value)}
                  placeholder="Operator identity"
                  className="px-3 py-2 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter Level 3 passcode"
                  autoComplete="current-password"
                  className="sm:col-span-2 px-3 py-2 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
              </div>
              <button
                type="submit"
                disabled={submitting || !passcode.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>{submitting ? 'Verifying...' : 'Unlock Level 3 Session'}</span>
              </button>
            </form>
          )}

          {/* Level 3 Audit Trail */}
          {status && status.recentAudit.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Recent Level 3 Authorization Audit
              </div>
              <div className="max-h-44 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                {status.recentAudit.map((evt) => (
                  <div key={evt.id} className="px-3 py-2 text-xs flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span
                        className={`font-mono font-semibold mr-2 ${
                          evt.outcome === 'BLOCKED'
                            ? 'text-red-700 dark:text-red-400'
                            : evt.outcome === 'ALLOWED'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {evt.outcome}
                      </span>
                      <span className="font-mono text-slate-900 dark:text-slate-100">{evt.action}</span>
                      <span className="text-slate-500 dark:text-slate-400 ml-2">{evt.reason}</span>
                    </div>
                    <span className="font-mono tabular-nums text-[11px] text-slate-400 dark:text-slate-500 shrink-0">
                      {evt.createdAt.replace('T', ' ').slice(0, 19)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
