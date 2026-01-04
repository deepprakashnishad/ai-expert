/**
 * AI Service
 *
 * Responsibilities:
 * - Select AI provider & model
 * - Enforce strict output schema
 * - Hide vendor details
 */

const openaiProvider = require('./providers/openaiProvider');

module.exports = {

  /**
   * Evaluate a decision using AI
   */
  async evaluateDecision({
    tenantId,
    decisionType,
    contextSnapshot,
    modelConfig
  }) {
    // v1: OpenAI only
    // v2: Provider selected dynamically
    const provider = openaiProvider;

    return provider.evaluate({
      decisionType,
      contextSnapshot,
      modelConfig
    });
  }
};
