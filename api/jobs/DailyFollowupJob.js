const leadsAdapter = require('../adapters/odoo/leads');
const scoring = require('../services/FollowupScoringService');
const selector = require('../services/FollowupSelectorService');
const composer = require('../services/MessageComposerService');
const writeback = require('../adapters/odoo/writeback');

module.exports = async function () {
  sails.log.info("Running daily AI follow-up job");

  const leads = await leadsAdapter.fetchNormalizedLeads(20);

  const enriched = leads.map(l => ({
    ...l,
    intelligence: scoring.scoreLead(l)
  }));

  const selected = selector.select(enriched);

  for (const item of selected) {
    const message =
      await composer.composeFollowup(item, item.intelligence);

    await writeback.logFollowup(
      item,
      item.intelligence,
      message
    );
  }

  sails.log.info("Daily follow-up job completed");
};
