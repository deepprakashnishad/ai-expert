const invoicesAdapter = require('../../../adapters/odoo/invoices');
const writeback = require('../../../adapters/odoo/writeback');

module.exports = {
  async execute({ decision, entityId, meta }) {

    if (decision === "APPROVE") {
      await invoicesAdapter.approveInvoice(entityId);
      return { executed: true, action: "APPROVED" };
    }

    // ESCALATE: write informational note
    if (decision === "ESCALATE") {
      const message = `
        AI Invoice Review Completed

        Decision: Escalated
        Confidence: ${meta.confidence}
        Reason Codes: ${meta.reasonCodes.join(', ')}

        No automatic action was taken.
      `.trim();

      await writeback.logNote({
        model: 'account.move',
        recordId: entityId,
        message
      });

      return { executed: false, action: "ESCALATED", noted: true };
    }

    return { executed: false, action: "NO_ACTION" };
  }
};
