const auth = require('./auth');

module.exports = {
  async fetchInvoice(invoiceId) {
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
          "account.move",
          "search_read",
          [[["id", "=", parseInt(invoiceId, 10)]]],
          {
            fields: [
              "id",
              "name",
              "amount_total",
              "state",
              "invoice_date",
              "invoice_date_due",
              "partner_id",
              "currency_id"
            ],
            limit: 1
          }
        ]
      },
      id: Date.now()
    };

    const response = await auth.request(payload);

    if (response.error) {
      sails.log.error("Odoo RPC error:", response.error);
      throw new Error(response.error.data?.message || "Odoo RPC error");
    }

    if (!Array.isArray(response.result) || response.result.length === 0) {
      return null;
    }

    return response.result[0];
  },

  async fetchRecentInvoices({ partnerId, limit }) {
    const { uid } = await auth.login();

    const domain = [];
    if (partnerId) {
      domain.push(["partner_id", "=", parseInt(partnerId, 10)]);
    }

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
          "account.move",
          "search_read",
          [domain],
          {
            fields: [
              "id",
              "name",
              "amount_total",
              "state",
              "invoice_date",
              "partner_id",
              "currency_id"
            ],
            limit: limit || 20,
            order: "invoice_date desc"
          }
        ]
      },
      id: Date.now()
    };

    const response = await auth.request(payload);

    if (response.error) {
      sails.log.error("Odoo RPC error:", response.error);
      throw new Error(response.error.data?.message || "Odoo RPC error");
    }

    if (!Array.isArray(response.result)) {
      sails.log.error("Unexpected Odoo response:", response);
      throw new Error("Invalid invoice response from Odoo");
    }

    return response.result;
  }
};