/**
 * WebhookController
 * Handles webhook registration
 */

module.exports = {

  /**
   * POST /v1/webhooks
   */
  async register(req, res) {
    try {
      const {
        webhook_id,
        url,
        secret,
        events,
        retry_policy,
        tenantId,
        purpose
      } = req.body;

      // Determine tenant association: prefer explicit tenantId in body, then header
      const resolvedTenantId = tenantId || req.headers['x-tenant-id'];

      if (!webhook_id || !url || !resolvedTenantId) {
        return res.badRequest({
          error: 'webhook_id, url and tenantId (or x-tenant-id header) are required'
        });
      }

      // Normalize incoming fields to model shape
      const payload = {
        webhookId: webhook_id,
        tenantId: resolvedTenantId,
        purpose: purpose || 'notifications',
        url,
        secret: secret || null,
        events: events || ['decision.completed'],
        retryPolicy: retry_policy || { max_retries: 5, backoff: 'exponential' },
        active: true
      };

      // Upsert using Waterline-compatible logic (findOne -> updateOne/create)
      const existing = await Webhook.findOne({ webhookId: webhook_id });

      if (existing) {
        await Webhook.updateOne({ id: existing.id }).set(payload);
      } else {
        await Webhook.create(payload);
      }

      return res.ok({ status: 'registered', webhook_id: webhook_id, tenantId: resolvedTenantId });

    } catch (err) {
      sails.log.error('Webhook registration failed:', err);
      return res.serverError({ error: 'Internal server error' });
    }
  }

};
