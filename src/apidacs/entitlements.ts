export type ProductTier = 'FREE' | 'PAID_TIER_1' | 'PAID_TIER_2';

export type EntitlementCapability =
  | 'FREE_AUDIT'
  | 'DETAILED_INVESTIGATION'
  | 'DEPENDENCY_IMPACT_ANALYSIS'
  | 'SUGGESTED_FIX_GENERATION'
  | 'REMEDIATION_EXECUTION'
  | 'POST_REMEDIATION_VERIFICATION';

export interface TierDefinition {
  id: ProductTier;
  name: string;
  tagline: string;
  capabilities: EntitlementCapability[];
  features: string[];
}

export const TIER_ORDER: Record<ProductTier, number> = {
  FREE: 0,
  PAID_TIER_1: 1,
  PAID_TIER_2: 2,
};

export const TIER_DEFINITIONS: Record<ProductTier, TierDefinition> = {
  FREE: {
    id: 'FREE',
    name: 'Free — Integrity Audit',
    tagline: 'Core project scanning, health overview, and finding discovery.',
    capabilities: ['FREE_AUDIT'],
    features: [
      'Run full and incremental integrity scans',
      'View overall project health and compliance decision',
      'Browse detected findings, categories, severities, and summaries',
      'See which findings have deeper investigation and fixes available',
    ],
  },
  PAID_TIER_1: {
    id: 'PAID_TIER_1',
    name: 'Paid Tier 1 — Investigation & Findings',
    tagline: 'Deep technical diagnosis, source context, and dependency impact.',
    capabilities: [
      'FREE_AUDIT',
      'DETAILED_INVESTIGATION',
      'DEPENDENCY_IMPACT_ANALYSIS',
    ],
    features: [
      'Full technical descriptions and root-cause analysis',
      'Exact affected files, locations, and real source code context',
      'Upstream and downstream dependency relationships and blast radius',
      'Related findings, common causes, evidence, and explanatory guidance',
    ],
  },
  PAID_TIER_2: {
    id: 'PAID_TIER_2',
    name: 'Paid Tier 2 — Suggested Fixes & Remediation',
    tagline: 'Code-aware fix proposals, safe diffs, controlled apply, and verification.',
    capabilities: [
      'FREE_AUDIT',
      'DETAILED_INVESTIGATION',
      'DEPENDENCY_IMPACT_ANALYSIS',
      'SUGGESTED_FIX_GENERATION',
      'REMEDIATION_EXECUTION',
      'POST_REMEDIATION_VERIFICATION',
    ],
    features: [
      'Generate concrete, evidence-based fix proposals with diffs',
      'Validate proposals against workspace rules, hashes, and syntax',
      'Approve, reject, and apply fixes under Level 3 authorization',
      'Atomic backups, safe rollback, re-scan verification, and fix history',
    ],
  },
};

export const CAPABILITY_REQUIRED_TIER: Record<EntitlementCapability, ProductTier> = {
  FREE_AUDIT: 'FREE',
  DETAILED_INVESTIGATION: 'PAID_TIER_1',
  DEPENDENCY_IMPACT_ANALYSIS: 'PAID_TIER_1',
  SUGGESTED_FIX_GENERATION: 'PAID_TIER_2',
  REMEDIATION_EXECUTION: 'PAID_TIER_2',
  POST_REMEDIATION_VERIFICATION: 'PAID_TIER_2',
};

export interface EntitlementStatusPayload {
  currentTier: ProductTier;
  tierName: string;
  source: 'env' | 'override' | 'default';
  capabilities: Record<EntitlementCapability, boolean>;
  requiredTierForCapability: Record<EntitlementCapability, ProductTier>;
  tiers: TierDefinition[];
  billingConfigured: boolean;
  billingNotice: string;
}

export function normalizeProductTier(raw: string | undefined | null): ProductTier | null {
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (normalized === 'FREE') return 'FREE';
  if (normalized === 'PAID_TIER_1' || normalized === 'TIER_1' || normalized === 'INVESTIGATION') {
    return 'PAID_TIER_1';
  }
  if (normalized === 'PAID_TIER_2' || normalized === 'TIER_2' || normalized === 'REMEDIATION') {
    return 'PAID_TIER_2';
  }
  return null;
}

/**
 * Centralized server-side entitlement resolver.
 * Never accepts tier elevation from client headers or request bodies.
 * Billing integration is intentionally not faked — set APIDACS_ENTITLEMENT_TIER
 * on the server or attach a verified billing provider when established.
 */
export class EntitlementManager {
  private readonly explicitTier?: ProductTier;

  constructor(options?: { tier?: ProductTier }) {
    this.explicitTier = options?.tier;
  }

  public getCurrentTier(): { tier: ProductTier; source: 'env' | 'override' | 'default' } {
    if (this.explicitTier) {
      return { tier: this.explicitTier, source: 'override' };
    }
    const fromEnv = normalizeProductTier(process.env.APIDACS_ENTITLEMENT_TIER);
    if (fromEnv) {
      return { tier: fromEnv, source: 'env' };
    }
    return { tier: 'FREE', source: 'default' };
  }

  public hasCapability(capability: EntitlementCapability): boolean {
    const { tier } = this.getCurrentTier();
    return TIER_DEFINITIONS[tier].capabilities.includes(capability);
  }

  public getRequiredTier(capability: EntitlementCapability): ProductTier {
    return CAPABILITY_REQUIRED_TIER[capability];
  }

  public getStatus(): EntitlementStatusPayload {
    const { tier, source } = this.getCurrentTier();
    const def = TIER_DEFINITIONS[tier];
    const capabilities: Record<EntitlementCapability, boolean> = {
      FREE_AUDIT: this.hasCapability('FREE_AUDIT'),
      DETAILED_INVESTIGATION: this.hasCapability('DETAILED_INVESTIGATION'),
      DEPENDENCY_IMPACT_ANALYSIS: this.hasCapability('DEPENDENCY_IMPACT_ANALYSIS'),
      SUGGESTED_FIX_GENERATION: this.hasCapability('SUGGESTED_FIX_GENERATION'),
      REMEDIATION_EXECUTION: this.hasCapability('REMEDIATION_EXECUTION'),
      POST_REMEDIATION_VERIFICATION: this.hasCapability('POST_REMEDIATION_VERIFICATION'),
    };

    return {
      currentTier: tier,
      tierName: def.name,
      source,
      capabilities,
      requiredTierForCapability: { ...CAPABILITY_REQUIRED_TIER },
      tiers: [
        TIER_DEFINITIONS.FREE,
        TIER_DEFINITIONS.PAID_TIER_1,
        TIER_DEFINITIONS.PAID_TIER_2,
      ],
      billingConfigured: false,
      billingNotice:
        'Automated billing is not configured in this build. Entitlements are enforced server-side from APIDACS_ENTITLEMENT_TIER (defaults to FREE). No payment is processed.',
    };
  }
}

export class EntitlementError extends Error {
  public readonly code = 'ENTITLEMENT_REQUIRED';
  public readonly statusCode = 403;
  public readonly capability: EntitlementCapability;
  public readonly requiredTier: ProductTier;
  public readonly currentTier: ProductTier;

  constructor(capability: EntitlementCapability, requiredTier: ProductTier, currentTier: ProductTier) {
    const reqName = TIER_DEFINITIONS[requiredTier].name;
    super(`This feature requires ${reqName}. Current tier: ${TIER_DEFINITIONS[currentTier].name}.`);
    this.name = 'EntitlementError';
    this.capability = capability;
    this.requiredTier = requiredTier;
    this.currentTier = currentTier;
  }
}
