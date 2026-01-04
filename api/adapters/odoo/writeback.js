const auth = require('./auth');

module.exports = {

  async logFollowup(lead, intelligence, message) {
    const { uid } = await auth.login();

    const body = `
<p><strong>AI Follow-up Suggestion</strong></p>
<ul>
  <li><strong>Priority:</strong> ${intelligence.priority}</li>
  <li><strong>Risk Score:</strong> ${intelligence.riskScore}</li>
  <li><strong>Reasons:</strong> ${intelligence.reasons.join(", ")}</li>
</ul>
<p><strong>Suggested Message:</strong></p>
<p>${message}</p>
`;

    const payload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          sails.config.odoo.db,
          uid,
          sails.config.odoo.password,
          "crm.lead",
          "message_post",
          [parseInt(lead.externalId, 10)],
          {
            body: body,
            message_type: "comment",
            subtype_xmlid: "mail.mt_note"
          }
        ]
      },
      id: Date.now()
    };

    const response = await auth.request(payload);

    if (response.error) {
      sails.log.error("Odoo writeback error:", response.error);
      throw new Error("Failed to post chatter message");
    }

    return true;
  },

  /**
   * Write an informational note to Odoo chatter
   *
   * @param {Object} params
   * @param {String} params.model - Odoo model name (e.g. 'account.move')
   * @param {String|Number} params.recordId - Odoo record ID
   * @param {String} params.message - Plain text or HTML message
   */
  async logNote({ model, recordId, message }) {
    if (!model || !recordId || !message) {
      throw new Error("logNote: model, recordId, and message are required");
    }

    // Use the model's message_post helper instead of creating mail.message directly
    // This ensures Odoo computes reply_to and other fields correctly for the target record.
    const { uid } = await auth.login();

    const payload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          sails.config.odoo.db,
          uid,
          sails.config.odoo.password,
          model,
          "message_post",
          [Number(recordId)],
          {
            body: message,
            message_type: "comment",
            subtype_xmlid: "mail.mt_note"
          }
        ]
      },
      id: Date.now()
    };

    const response = await auth.request(payload);

    if (response.error) {
      sails.log.error("Odoo writeback error:", response.error);
      throw new Error("Failed to post chatter message");
    }

    return true;
  }

};
