module.exports = {

  select(leads) {
    const config = sails.config.followup;

    const byPriority = {
      HIGH: [],
      MEDIUM: [],
      LOW: []
    };

    // Group & sort by riskScore (desc)
    for (const lead of leads) {
      const p = lead.intelligence.priority;
      if (byPriority[p]) {
        byPriority[p].push(lead);
      }
    }

    Object.keys(byPriority).forEach(p => {
      byPriority[p].sort(
        (a, b) => b.intelligence.riskScore - a.intelligence.riskScore
      );
    });

    const selected = [];

    // Step 1: Respect per-priority limits
    for (const p of ["HIGH", "MEDIUM", "LOW"]) {
      const quota = config.limits[p] || 0;
      if (quota <= 0) continue;

      const available = byPriority[p].slice(0, quota);
      selected.push(...available);
    }

    // Step 2: Fill up to maxTotal using remaining best leads
    if (selected.length < config.maxTotal) {
      const alreadyPicked = new Set(
        selected.map(l => l.externalId)
      );

      const remaining = ["HIGH", "MEDIUM", "LOW"]
        .flatMap(p => byPriority[p])
        .filter(l => !alreadyPicked.has(l.externalId));

      remaining.sort(
        (a, b) => b.intelligence.riskScore - a.intelligence.riskScore
      );

      const needed = config.maxTotal - selected.length;
      selected.push(...remaining.slice(0, needed));
    }

    return selected;
  }
};
