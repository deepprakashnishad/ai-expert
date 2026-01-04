const leadsAdapter = require('../adapters/odoo/leads');

module.exports = {

  async leads(req, res) {
    try {
      const leads = await leadsAdapter.fetchNormalizedLeads(10);
      return res.json({
        success: true,
        count: leads.length,
        leads
      });
    } catch (err) {
      sails.log.error(err);
      return res.serverError(err.message);
    }
  }
};
