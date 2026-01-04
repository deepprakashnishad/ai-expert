/**
 * Contract: Decision Input
 * Generic input for all decision types
 */

module.exports = {
  validate(input) {
    if (!input || typeof input !== 'object') return false;

    if (typeof input.tenantId !== 'string' || !input.tenantId) {
      return false;
    }

    if (typeof input.decisionType !== 'string' || !input.decisionType) {
      return false;
    }

    if (typeof input.entityId !== 'string' || !input.entityId) {
      return false;
    }

    if (
      typeof input.contextSnapshot !== 'object' ||
      input.contextSnapshot === null ||
      Array.isArray(input.contextSnapshot)
    ) {
      return false;
    }

    return true;
  }
};
