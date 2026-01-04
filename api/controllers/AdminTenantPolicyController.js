module.exports = {

  async get(req, res) {
    try {
      const { id, decisionType } = req.params;

      const policy = await TenantDecisionPolicy.findOne({
        tenantId: id,
        decisionType,
        isActive: true
      });

      return res.ok(policy || {});
    } catch (err) {
      return res.serverError(err);
    }
  },

  async update(req, res) {
    try {
      const { id: tenantKey, decisionType } = req.params;
      const { config } = req.body;

      if (!config) {
        return res.badRequest("Policy config is required");
      }

      const now = new Date();

      // 1. Find currently active policy
      const activePolicy = await TenantDecisionPolicy.findOne({
        tenantKey,
        decisionType,
        isActive: true
      });

      let nextVersion = 'v1';

      // 2. Deactivate existing policy (if any)
      if (activePolicy) {
        await TenantDecisionPolicy.updateOne({
          id: activePolicy.id
        }).set({
          isActive: false,
          endAt: now
        });

        // Increment version safely
        const match = activePolicy.version.match(/^v(\d+)$/);
        const currentVersionNum = match ? parseInt(match[1], 10) : 1;
        nextVersion = `v${currentVersionNum + 1}`;
      }

      // 3. Create new policy version
      const newPolicy = await TenantDecisionPolicy.create({
        tenantKey,
        decisionType,
        version: nextVersion,
        config,
        isActive: true,
        startAt: now
      }).fetch();

      return res.ok(newPolicy);

    } catch (err) {
      return res.serverError(err);
    }
  }

};
