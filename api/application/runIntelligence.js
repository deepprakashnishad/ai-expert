const scoreLead = require('../core/scoring/scoreLead');
const selectFollowups = require('../core/selection/selectFollowups');

module.exports = async function runIntelligence({
  leadSource,   // LeadSourcePort
  policy,       // plain object
  composer,     // AIComposerPort
  writeback     // WritebackPort
}) {
  const leads = await leadSource.fetchLeads();

  const enriched = leads.map(lead => ({
    ...lead,
    intelligence: scoreLead(lead)
  }));

  const selected = selectFollowups(enriched, policy);

  const results = [];

  for (const item of selected) {
    const message = await composer.compose(item, item.intelligence);
    await writeback.logFollowup(item, item.intelligence, message);

    results.push({
      leadId: item.externalId,
      priority: item.intelligence.priority,
      message: message
    });
  }

  return results;
};
