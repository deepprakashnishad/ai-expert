module.exports = function applyGuardrails({
  aiDecision,
  policy,
  context
}) {
  const violations = [];

  // 1. Feature switch
  if (policy.auto_approve_enabled !== true) {
    violations.push("AUTO_APPROVAL_DISABLED");
  }

  // 2. Confidence threshold
  if (aiDecision.confidence < policy.min_confidence) {
    violations.push("LOW_CONFIDENCE");
  }

  // 3. Amount limit
  if (
    context?.current?.amount >
    policy.max_amount_auto_approve
  ) {
    violations.push("AMOUNT_EXCEEDS_LIMIT");
  }

  // 4. Future date check
  const evaluationDate = new Date(context.evaluation_date);
  const invoiceDate = new Date(context.current.invoice_date);

  const daysInFuture =
    Math.ceil(
      (invoiceDate - evaluationDate) /
      (1000 * 60 * 60 * 24)
    );

  if (daysInFuture > policy.allow_future_invoice_days) {
    violations.push("FUTURE_DATED_INVOICE");
  }

  return {
    allowed: violations.length === 0,
    finalDecision: violations.length === 0
      ? aiDecision.decision
      : "ESCALATE",
    violations
  };
};
