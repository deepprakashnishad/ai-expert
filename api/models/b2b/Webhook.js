module.exports = {
  attributes: {
    webhookId: {
      type: 'string',
      required: true,
      unique: true
    },

    tenantId: {
      type: 'string',
      required: true,
      description: 'Identifier of the tenant this webhook belongs to'
    },

    purpose: {
      type: 'string',
      isIn: ['notifications', 'audit', 'integration'],
      defaultsTo: 'notifications',
      description: 'Reason/purpose for the webhook'
    },

    url: {
      type: 'string',
      required: true
    },

    secret: {
      type: 'string',
      allowNull: true
    },

    events: {
      type: 'json',
      defaultsTo: ['decision.completed']
    },

    retryPolicy: {
      type: 'json',
      defaultsTo: { max_retries: 5, backoff: 'exponential' }
    },

    active: {
      type: 'boolean',
      defaultsTo: true
    }
  }
};
