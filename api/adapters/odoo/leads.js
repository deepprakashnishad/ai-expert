const auth = require('./auth');

module.exports = {

  async fetchRawLeads(limit = 20) {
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
          "crm.lead",
          "search_read",
          [[]],
          {
            fields: [
              "id",
              "name",
              "expected_revenue",
              "stage_id",
              "create_date",
              "write_date",
              "source_id"
            ],
            limit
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
      throw new Error("Invalid lead response from Odoo");
    }

    return response.result;
  },

  normalize(odooLead) {
    return {
      externalId: String(odooLead.id),
      entityType: "lead",
      value: odooLead.expected_revenue || 0,
      status: odooLead.stage_id ? odooLead.stage_id[1] : "unknown",
      createdAt: odooLead.create_date,
      lastInteractionAt: odooLead.write_date || odooLead.create_date,
      source: odooLead.source_id ? odooLead.source_id[1] : "unknown"
    };
  },

  async fetchNormalizedLeads(limit = 20) {
    const raw = await this.fetchRawLeads(limit);
    return raw.map(this.normalize);
  }
};
