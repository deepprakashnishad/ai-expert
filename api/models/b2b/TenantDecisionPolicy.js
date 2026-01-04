module.exports = {
  attributes: {
    tenantKey: {
      type: 'string',
      required: true
    },

    decisionType: {
      type: 'string',
      required: true
    },

    version: {
      type: 'string',
      required: true
    },

    config: {
      type: 'json',
      required: true
    },

    isActive: {
      type: 'boolean',
      defaultsTo: true
    },

    startAt: {
      type: 'ref',
      columnType: 'datetime',
      required: true
    },

    endAt: {
      type: 'ref',
      columnType: 'datetime'
    }
  },

  indexes: [
    {
      attributes: ['tenantKey', 'decisionType', 'version'],
      unique: true
    }
  ]
};
