// Use the centralized Odoo leads adapter to fetch normalized leads
const leadsAdapter = require('../../../adapters/odoo/leads');

module.exports = {
  /**
   * Fetch leads from Odoo and return them in normalized form.
   * Accepts an optional `limit` to control how many leads are returned.
   */
  async fetchLeads(limit = 20) {
    if (!leadsAdapter || typeof leadsAdapter.fetchNormalizedLeads !== 'function') {
      throw new Error('Odoo leads adapter with fetchNormalizedLeads is required');
    }

    // Delegate to the adapter which returns normalized lead objects
    return leadsAdapter.fetchNormalizedLeads(limit);
  }
};
