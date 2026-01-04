/**
 * Contract: AI Decision Output
 * Strict validation – no free text, no extra fields assumed
 */

module.exports = {
  ALLOWED_DECISIONS: ['APPROVE', 'REJECT', 'ESCALATE'],

  validate(output) {
    if (!output || typeof output !== 'object') return false;

    // decision
    if (!this.ALLOWED_DECISIONS.includes(output.decision)) {
      return false;
    }

    // confidence
    if (
      typeof output.confidence !== 'number' ||
      output.confidence < 0 ||
      output.confidence > 1
    ) {
      return false;
    }

    // reason_codes
    if (
      !Array.isArray(output.reason_codes) ||
      !output.reason_codes.every(r => typeof r === 'string')
    ) {
      return false;
    }

    // signals (optional)
    if (
      output.signals !== undefined &&
      (typeof output.signals !== 'object' || Array.isArray(output.signals))
    ) {
      return false;
    }

    return true;
  }
};
