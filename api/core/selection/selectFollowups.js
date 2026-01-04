module.exports = function selectFollowups(leads, policy) {
  const grouped = { HIGH: [], MEDIUM: [], LOW: [] };

  for (const lead of leads) {
    grouped[lead.intelligence.priority].push(lead);
  }

  Object.values(grouped).forEach(group =>
    group.sort((a, b) =>
      b.intelligence.riskScore - a.intelligence.riskScore
    )
  );

  const selected = [];

  for (const p of ["HIGH", "MEDIUM", "LOW"]) {
    const limit = policy.limits[p] || 0;
    selected.push(...grouped[p].slice(0, limit));
  }

  if (selected.length < policy.maxTotal) {
    const remaining = ["HIGH", "MEDIUM", "LOW"]
      .flatMap(p => grouped[p])
      .filter(l => !selected.includes(l))
      .sort(
        (a, b) =>
          b.intelligence.riskScore - a.intelligence.riskScore
      );

    selected.push(
      ...remaining.slice(0, policy.maxTotal - selected.length)
    );
  }

  return selected;
};
