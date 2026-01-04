const FEATURE_REGISTRY =
  require('./featureRegistry');

module.exports = {

  async isFeatureAllowed({ tenantId, featureKey }) {
    if (!tenantId) return false;

    if (!FEATURE_REGISTRY[featureKey]) {
      throw new Error(`Unknown feature: ${featureKey}`);
    }

    const feature = await TenantFeature.findOne({
      tenantId,
      featureKey
    });

    if (!feature || feature.enabled !== true) {
      return false;
    }

    const now = new Date();

    // Trial expired
    if (feature.isTrial && feature.trialEndsAt) {
      if (now > new Date(feature.trialEndsAt)) {
        return false;
      }
    }

    // Subscription expired
    if (feature.expiresAt) {
      if (now > new Date(feature.expiresAt)) {
        return false;
      }
    }

    return true;
  }
};
