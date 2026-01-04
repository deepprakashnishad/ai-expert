module.exports = {

  async getExecutionContext({ tenantId }) {

    return {
      tenantId,
      erpType: 'odoo',      // "odoo", "erpnext", "custom-api"
      erpConfig:  sails.config.odoo   // credentials, endpoints
    };
    const tenant = await Tenant.findOne({ tenantId, isActive: true });

    if (!tenant) {
      throw new Error(`Tenant not found or inactive: ${tenantId}`);
    }

    return {
      tenantId: tenant.tenantId,
      erpType: tenant.erpType,
      erpConfig: tenant.erpConfig
    };
  }
};
