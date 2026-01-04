const { get } = require('grunt');
const odooLeadSource = require('./odoo/leadSource');
const odooWriteback = require('./odoo/writeback');
const odooInvoiceExecutor =
  require('./odoo/invoiceExecutor');

module.exports = {
  getResolvedExecutor(capability, tenantKey) {
    return this._resolve(capability, tenantKey);
  },

  async _resolve(capability, tenantKey) {
    const tenant = await Tenant.findOne({ tenantKey });
    if (!tenant) {
      throw new Error(`Unknown tenant ${tenantKey}`);
    }

    switch (tenant.erpType) {
      case 'odoo':
        return this._resolveOdoo(capability);
      default:
        throw new Error(`Unsupported ERP: ${tenant.erpType}`);
    }
  },

  _resolveOdoo(capability) {
    switch (capability) {
        case 'invoiceContextSource':
            return odooInvoiceContext;
        case 'invoiceExecutor':
            return odooInvoiceExecutor;
        case "leadSource": 
            return odooLeadSource;
        case "writeback":
            return odooWriteback;
        default:
            throw new Error(`Unsupported capability: ${capability}`);
    }
  }

};
