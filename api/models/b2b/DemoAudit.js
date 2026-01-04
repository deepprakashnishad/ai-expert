module.exports = {
  attributes: {
    decisionType: { type: 'string', required: true },
    inputSnapshot: { type: 'json', required: true },
    aiDecision: { type: 'json', required: true },
    guardrailResult: { type: 'json', required: true },
  }
};
