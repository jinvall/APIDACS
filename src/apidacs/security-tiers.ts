import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ensureDir, stableId } from './platform.js';

export type SecurityTierLevel = 1 | 2 | 3;

export interface SecurityTierDescriptor {
  level: SecurityTierLevel;
  name: string;
  invasive: boolean;
  requiresUnlock: boolean;
  description: string;
  capabilities: string[];
}

export const SECURITY_TIERS: SecurityTierDescriptor[] = [
  {
    level: 1,
    name: 'Level 1 — Discovery & Observation',
    invasive: false,
    requiresUnlock: false,
    description: 'Non-invasive read-only source discovery, AST indexing, dependency mapping, and processing logs.',
    capabilities: [
      'Browse drives, folders, and files',
      'Run full or incremental static scans',
      'Inspect findings, graphs, docs, and logs',
    ],
  },
  {
    level: 2,
    name: 'Level 2 — Investigation & Classification',
    invasive: false,
    requiresUnlock: false,
    description: 'Non-invasive read-only 8-step AST reference tracing, blast-radius analysis, and triage notes.',
    capabilities: [
      'Execute 8-step read-only investigations',
      'Run change-impact tracing',
      'Record classifications and triage dispositions',
    ],
  },
  {
    level: 3,
    name: 'Level 3 — Remediation & Gate Controls',
    invasive: true,
    requiresUnlock: true,
    description: 'Potentially high-impact actions that authorize remediation plans, verify/close findings, alter compliance gates, or remove workspaces.',
    capabilities: [
      'Create and authorize remediation plans',
      'Run closure, verification, or reopen transitions',
      'Modify enforcement modes, exceptions, and workspace deletion',
    ],
  },
];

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

interface VerifiedTokenPayload {
  jti: string;
  sub: string;
  tier: 3;
  iat: number;
  exp: number;
}

const IN_MEMORY_SESSION_SECRET = crypto.randomBytes(32);
const PLACEHOLDER_PASSCODE = 'MY_APIDACS_REMEDIATION_PASSCODE';
const SESSION_TTL_MS = 30 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30 * 1000;

function getSessionSecret(): Buffer {
  const configured = process.env.APIDACS_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return IN_MEMORY_SESSION_SECRET;
}

function getEnvPasscode(): string | null {
  const val = process.env.APIDACS_REMEDIATION_PASSCODE?.trim();
  if (!val || val === PLACEHOLDER_PASSCODE) return null;
  return val;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export class SecurityTierManager {
  private readonly dbPath: string;
  private readonly db: DatabaseSync;
  private readonly revokedTokens = new Set<string>();
  private failedAttempts = 0;
  private lockedUntilMs = 0;

  constructor(workspaceRoot: string) {
    const apidacsDir = path.join(path.resolve(workspaceRoot), '.apidacs');
    ensureDir(apidacsDir);
    this.dbPath = path.join(apidacsDir, 'security.db');
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS security_credentials (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        updated_by TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS security_audit (
        id TEXT PRIMARY KEY,
        tier INTEGER NOT NULL,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        target_id TEXT,
        outcome TEXT NOT NULL,
        reason TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
  }

  public close(): void {
    this.db.close();
  }

  public getPasscodeSource(): 'env' | 'claimed' | 'unclaimed' {
    if (getEnvPasscode()) return 'env';
    const row = this.db.prepare('SELECT id FROM security_credentials WHERE id = 1').get();
    return row ? 'claimed' : 'unclaimed';
  }

  public getStatus(authHeader?: string): SecurityStatusPayload {
    const source = this.getPasscodeSource();
    const verified = this.verifyBearerHeader(authHeader);
    const recentRows = this.db
      .prepare('SELECT * FROM security_audit ORDER BY created_at DESC LIMIT 20')
      .all() as Array<Record<string, unknown>>;

    return {
      tiers: SECURITY_TIERS,
      level3Protection: {
        passcodeSource: source,
        needsInitialClaim: source === 'unclaimed',
        unlocked: Boolean(verified),
        expiresAt: verified ? new Date(verified.exp).toISOString() : null,
        actor: verified ? verified.sub : null,
      },
      recentAudit: recentRows.map((r) => ({
        id: String(r.id),
        tier: Number(r.tier) as SecurityTierLevel,
        actor: String(r.actor),
        action: String(r.action),
        targetId: r.target_id ? String(r.target_id) : null,
        outcome: r.outcome as SecurityAuditRecord['outcome'],
        reason: String(r.reason),
        createdAt: String(r.created_at),
      })),
    };
  }

  public claimInitialPasscode(
    passcode: string,
    actor = 'workspace-admin',
  ): { token: string; expiresAt: string } {
    if (getEnvPasscode()) {
      throw new Error('Level 3 passcode is already configured via server environment secrets.');
    }
    const trimmed = passcode.trim();
    if (trimmed.length < 6) {
      throw new Error('Passcode must be at least 6 characters long.');
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(trimmed, salt, 64).toString('hex');
    const now = new Date().toISOString();

    this.db.exec('BEGIN IMMEDIATE;');
    try {
      const existing = this.db.prepare('SELECT COUNT(*) as c FROM security_credentials').get() as { c: number };
      if (existing.c > 0) {
        throw new Error('Level 3 passcode has already been claimed on this workspace.');
      }
      this.db
        .prepare(
          'INSERT INTO security_credentials (id, password_hash, salt, updated_by, updated_at) VALUES (1, ?, ?, ?, ?)',
        )
        .run(derived, salt, actor, now);
      this.db.exec('COMMIT;');
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // Ignore rollback errors
      }
      throw err;
    }

    this.recordAudit(3, actor, 'CLAIM_LEVEL3_PASSCODE', null, 'SECURITY_EVENT', 'Initial Level 3 remediation passcode claimed.');
    return this.issueToken(actor);
  }

  public unlockWithPasscode(
    passcode: string,
    actor = 'workspace-operator',
  ): { token: string; expiresAt: string } {
    const nowMs = Date.now();
    if (nowMs < this.lockedUntilMs) {
      const waitSec = Math.ceil((this.lockedUntilMs - nowMs) / 1000);
      this.recordAudit(3, actor, 'UNLOCK_LEVEL3', null, 'BLOCKED', 'Rate-limited unlock attempt.');
      throw new Error(`Too many failed attempts. Wait ${waitSec}s before trying again.`);
    }

    const source = this.getPasscodeSource();
    if (source === 'unclaimed') {
      throw new Error('No Level 3 passcode has been claimed yet. Complete first-run passcode setup.');
    }

    let valid = false;
    const candidate = passcode.trim();
    const envPass = getEnvPasscode();

    if (envPass) {
      const a = crypto.createHash('sha256').update(candidate).digest();
      const b = crypto.createHash('sha256').update(envPass).digest();
      valid = crypto.timingSafeEqual(a, b);
    } else {
      const row = this.db
        .prepare('SELECT password_hash, salt FROM security_credentials WHERE id = 1')
        .get() as { password_hash: string; salt: string } | undefined;
      if (row) {
        const expected = Buffer.from(row.password_hash, 'hex');
        const actual = crypto.scryptSync(candidate, row.salt, 64);
        if (expected.length === actual.length) {
          valid = crypto.timingSafeEqual(expected, actual);
        }
      }
    }

    if (!valid) {
      this.failedAttempts += 1;
      if (this.failedAttempts >= MAX_FAILED_ATTEMPTS) {
        this.lockedUntilMs = Date.now() + LOCKOUT_MS;
        this.failedAttempts = 0;
      }
      this.recordAudit(3, actor, 'UNLOCK_LEVEL3', null, 'BLOCKED', 'Invalid Level 3 passcode provided.');
      throw new Error('Invalid Level 3 authorization passcode.');
    }

    this.failedAttempts = 0;
    this.lockedUntilMs = 0;
    this.recordAudit(3, actor, 'UNLOCK_LEVEL3', null, 'SECURITY_EVENT', 'Level 3 remediation authorization unlocked.');
    return this.issueToken(actor);
  }

  public revokeBearerHeader(authHeader?: string): void {
    const verified = this.verifyBearerHeader(authHeader);
    if (verified) {
      this.revokedTokens.add(verified.jti);
      this.recordAudit(3, verified.sub, 'LOCK_LEVEL3', null, 'SECURITY_EVENT', 'Level 3 remediation authorization locked.');
    }
  }

  public verifyBearerHeader(authHeader?: string): VerifiedTokenPayload | null {
    if (!authHeader || typeof authHeader !== 'string') return null;
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7).trim();
    if (!token) return null;

    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encodedPayload, encodedSig] = parts;
    if (!encodedPayload || !encodedSig) return null;

    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(encodedPayload)
      .digest();
    let providedSig: Buffer;
    try {
      providedSig = Buffer.from(encodedSig, 'base64url');
    } catch {
      return null;
    }

    if (expectedSig.length !== providedSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) return null;

    try {
      const parsed = JSON.parse(base64UrlDecode(encodedPayload)) as VerifiedTokenPayload;
      if (parsed.tier !== 3 || !parsed.jti || !parsed.exp || parsed.exp <= Date.now()) {
        return null;
      }
      if (this.revokedTokens.has(parsed.jti)) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  public recordAudit(
    tier: SecurityTierLevel,
    actor: string,
    action: string,
    targetId: string | null,
    outcome: SecurityAuditRecord['outcome'],
    reason: string,
  ): void {
    const now = new Date().toISOString();
    const id = stableId('sec_aud', String(tier), action, now, Math.random().toString());
    this.db
      .prepare(
        `INSERT INTO security_audit (id, tier, actor, action, target_id, outcome, reason, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(id, tier, actor, action, targetId, outcome, reason, now);
  }

  private issueToken(sub: string): { token: string; expiresAt: string } {
    const iat = Date.now();
    const exp = iat + SESSION_TTL_MS;
    const payload: VerifiedTokenPayload = {
      jti: crypto.randomBytes(16).toString('hex'),
      sub,
      tier: 3,
      iat,
      exp,
    };
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const sig = crypto.createHmac('sha256', getSessionSecret()).update(encodedPayload).digest('base64url');
    return {
      token: `${encodedPayload}.${sig}`,
      expiresAt: new Date(exp).toISOString(),
    };
  }
}

export function getSecurityDbExists(workspaceRoot: string): boolean {
  return fs.existsSync(path.join(path.resolve(workspaceRoot), '.apidacs', 'security.db'));
}
