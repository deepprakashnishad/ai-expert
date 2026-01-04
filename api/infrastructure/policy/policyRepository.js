/**
 * Policy Repository
 *
 * Supports:
 * 1. Lead Intelligence policies (existing)
 * 2. Decision Automation policies (new)
 *
 * Fully backward compatible.
 */

/* -----------------------
   EXISTING INTELLIGENCE POLICY
------------------------ */

const DEFAULT_INTELLIGENCE_POLICY = {
  maxTotal: 5,
  limits: { HIGH: 3, MEDIUM: 2, LOW: 1 },
  mode: 'MANUAL'
};

/* -----------------------
   NEW DECISION POLICIES
------------------------ */

const DEFAULT_DECISION_POLICIES = {
  invoice_approval: {
    min_confidence: 0.85,
    allow_future_invoice_days: 0,
    max_amount_auto_approve: 50000,
    require_history_count: 5,
    auto_approve_enabled: true,
    escalation_note_enabled: true
  }
};


module.exports = {

  /* =====================================================
     EXISTING API — DO NOT BREAK
     Used by lead intelligence module
  ====================================================== */

  async getPolicy({ tenantId }) {
    if (!tenantId) return { ...DEFAULT_INTELLIGENCE_POLICY };

    const policy = await TenantPolicy.findOne({ tenantId });

    if (!policy) return { ...DEFAULT_INTELLIGENCE_POLICY };

    return {
      maxTotal: policy.maxTotal,
      limits: policy.limits,
      mode: policy.mode
    };
  },

  /* =====================================================
     NEW API — DECISION AUTOMATION
  ====================================================== */

  async getDecisionPolicy({ tenantId, decisionType }) {
    const base = DEFAULT_DECISION_POLICIES[decisionType];

    if (!tenantId) return base;

    const tenantPolicy =
      await TenantDecisionPolicy.findOne({
        tenantId,
        decisionType,
        isActive: true
      });

    if (!tenantPolicy) return base;

    return {
      ...base,
      ...tenantPolicy.config,
      version: tenantPolicy.version
    };
  }

};
