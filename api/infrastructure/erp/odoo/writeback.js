// Delegate writeback operations to the Odoo adapter implementation
const writebackAdapter = require('../../../adapters/odoo/writeback');

module.exports = {
  async logFollowup(lead, intelligence, message) {
    if (!writebackAdapter || typeof writebackAdapter.logFollowup !== 'function') {
      throw new Error('Odoo writeback adapter with logFollowup is required');
    }

    return writebackAdapter.logFollowup(lead, intelligence, message);
  }
};
