const executeIntelligence =
  require('../application/composition/intelligenceComposition');

module.exports = {

  async analyze(req, res) {
    let tenantId = req.headers['x-tenant-id'];

    if (!tenantId) {
      tenantId = 'defaultTenant'; // default for testing
    }
    const results = await executeIntelligence({ tenantId: tenantId });
    return res.json({ success: true, results });
  },

  /**
   * Production-facing endpoint for running decisions for a tenant.
   * Accepts a POST payload with { tenantKey, decisionType, entityRef, contextOverride }
   * Currently supports `invoice_approval` (delegates to application/runInvoiceDecision).
   */
  async process(req, res) {
    try {
      const body = req.body || {};

      const tenantKey = body.tenantKey || req.headers['x-tenant-id'];
      const decisionType = body.decisionType;
      const entityRef = body.entityRef || body.entityId;
      const contextOverride = body.contextOverride;

      if (!tenantKey || !decisionType) {
        return res.badRequest('tenantKey and decisionType are required');
      }

      // Currently only invoice decision is supported; extend as needed.
      if (decisionType === 'invoice_approval') {
        const runInvoiceDecision = require('../application/runInvoiceDecision');

        const result = await runInvoiceDecision({
          tenantKey,
          entityRef,
          contextOverride,
          isDemo: false
        });

        return res.json({ success: true, result });
      }

      return res.badRequest('Unsupported decisionType');
    } catch (err) {
      return res.serverError(err);
    }
  }
};
