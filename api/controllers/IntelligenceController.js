const executeIntelligence =
  require('../application/composition/intelligenceComposition');

module.exports = {

  async analyze(req, res) {
    const tenantId = req.headers['x-tenant-id'];

    if (!tenantId) {
      tenantId = 'defaultTenant'; // default for testing
    }
    const results = await executeIntelligence({tenantId: tenantId});
    return res.json({ success: true, results });
  }
};
