const entitlementService =
  require('../infrastructure/features/entitlementService');

/**
 * Feature entitlement guard
 * Blocks access BEFORE controller execution
 */
module.exports = async function featureEntitlement(req, res, proceed) {
  const tenantId = req.headers['x-tenant-id'];

  if (!tenantId) {
    return res.forbidden('Missing tenant context');
  }

  // Map controller.action → featureKey
  const featureMap = {
    'InvoiceDecisionController.decide': 'invoice_auto_approval',
    'IntelligenceController.analyze': 'lead_auto_followup'
  };

  const actionKey =
    `${req.options.controller}.${req.options.action}`;

  const featureKey = featureMap[actionKey];

  // No feature required for this route
  if (!featureKey) {
    return proceed();
  }

  const allowed = await entitlementService.isFeatureAllowed({
    tenantId,
    featureKey
  });

  if (!allowed) {
    return res.forbidden({
      error: 'FEATURE_NOT_AVAILABLE',
      feature: featureKey,
      message: 'This feature is not enabled or has expired'
    });
  }

  return proceed();
};
