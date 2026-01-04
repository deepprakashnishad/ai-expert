module.exports = {
  attributes: {
    tenantId: {
      type: 'string',
      required: true,
      unique: true
    },

    maxTotal: {
      type: 'number',
      defaultsTo: 5
    },

    limits: {
      type: 'json',
      defaultsTo: {
        HIGH: 3,
        MEDIUM: 2,
        LOW: 1
      }
    },

    mode: {
      type: 'string',
      isIn: ['MANUAL', 'AUTO'],
      defaultsTo: 'MANUAL'
    }
  }
};
