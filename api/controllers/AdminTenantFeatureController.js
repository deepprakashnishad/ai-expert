module.exports = {

  async get(req, res) {
    try {
      const features = await TenantFeature.find({
        tenantId: req.params.id
      });

      return res.ok(features);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async update(req, res) {
    try {
      const tenantId = req.params.id;
      var updates = req.body; // array of features
        if(!Array.isArray(updates)) {
            updates['featureKey'] = "invoice_auto_approval";
            updates = [updates];    
        }
            
    for (const feature of updates) {
      const where = { tenantId, featureKey: feature.featureKey };

      // Waterline (Sails) does not have `upsert` across adapters; implement
      // an upsert-like behavior using findOne -> updateOne / create.
      const existing = await TenantFeature.findOne(where);

      const values = {
        tenantId,
        featureKey: feature.featureKey,
        enabled: feature.enabled,
        isTrial: feature.isTrial,
        trialEndsAt: feature.trialEndsAt,
        expiresAt: feature.expiresAt
      };

      if (existing) {
        // updateOne with .set is supported by Waterline and returns the updated record
        await TenantFeature.updateOne({ id: existing.id }).set(values);
      } else {
        await TenantFeature.create(values);
      }
    }

      return res.ok({ updated: true });
    } catch (err) {
      return res.serverError(err);
    }
  }

};
