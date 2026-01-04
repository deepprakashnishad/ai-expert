/**
 * Contract: Guardrail Result
 * This represents the final allowed / blocked decision
 */

module.exports = {
  ALLOWED_DECISIONS: ['APPROVE', 'REJECT', 'ESCALATE'],

  validate(result) {
    if (!result || typeof result !== 'object') return false;

    // allowed
    if (typeof result.allowed !== 'boolean') {
      return false;
    }

    // finalDecision
    if (!this.ALLOWED_DECISIONS.includes(result.finalDecision)) {
      return false;
    }

    // violations
    if (
      !Array.isArray(result.violations) ||
      !result.violations.every(v => typeof v === 'string')
    ) {
      return false;
    }

    return true;
  }
};
