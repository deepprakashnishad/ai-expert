module.exports = {
  attributes: {
    tenantId: {
      type: 'string',
      required: true
    },

    featureKey: {
      type: 'string',
      required: true
      // e.g. invoice_auto_approval, lead_auto_followup
    },

    enabled: {
      type: 'boolean',
      defaultsTo: false
    },

    isTrial: {
      type: 'boolean',
      defaultsTo: false
    },

    trialEndsAt: {
      type: 'ref',   // Date
      columnType: 'datetime'
    },

    expiresAt: {
      type: 'ref',   // Date
      columnType: 'datetime'
    }
  },

  indexes: [
    { attributes: ['tenantId', 'featureKey'], unique: true }
  ]
};
