module.exports = function scoreLead(lead, now = Date.now()) {
  const lastTouch = new Date(lead.lastInteractionAt).getTime();
  const hoursIdle = (now - lastTouch) / (1000 * 60 * 60);

  let score = 0;
  const reasons = [];

  if (hoursIdle > 72) {
    score += 40;
    reasons.push("No follow-up in last 72 hours");
  } else if (hoursIdle > 24) {
    score += 20;
    reasons.push("No follow-up in last 24 hours");
  }

  if (lead.value > 50000) {
    score += 30;
    reasons.push("High potential deal value");
  } else if (lead.value > 20000) {
    score += 15;
    reasons.push("Medium deal value");
  }

  if (["New", "Qualified"].includes(lead.status)) {
    score += 20;
    reasons.push(`Lead is in ${lead.status} stage`);
  }

  score = Math.min(score, 100);

  return {
    riskScore: score,
    priority:
      score >= 70 ? "HIGH" :
      score >= 40 ? "MEDIUM" :
      "LOW",
    reasons
  };
};
