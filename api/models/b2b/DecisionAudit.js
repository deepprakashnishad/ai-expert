module.exports = {
  attributes: {
    tenantId: { type: 'string', required: true },
    decisionType: { type: 'string', required: true },
    entityId: { type: 'string', required: true },

    inputSnapshot: { type: 'json', required: true },
    aiDecision: { type: 'json', required: true },
    guardrailResult: { type: 'json', required: true },
    executionResult: { type: 'json', required: true },

    modelVersion: { type: 'string' },
    policyVersion: { type: 'string' }
  }
};
