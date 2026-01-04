module.exports = {
  attributes: {
    tenantId: {
      type: 'string',
      required: true,
      unique: true
    },

    name: {
      type: 'string',
      required: true
    },

    erpType: {
      type: 'string',
      isIn: ['odoo', 'erpnext', 'custom'],
      defaultsTo: 'odoo'
    },

    erpConfig: {
      type: 'json',
      defaultsTo: {}
    },

    isActive: {
      type: 'boolean',
      defaultsTo: true
    }
  }
};
