module.exports = {

  async list(req, res) {
    try {
      console.log('AdminAuditLogController.list called with query:', req.query);
      const { tenantId, decisionType } = req.query;

      const where = {};
      if (tenantId) where.tenantId = tenantId;
      if (decisionType) where.decisionType = decisionType;

      const logs = await DecisionAudit.find(where)
        .sort('createdAt DESC')
        .limit(100);

      return res.ok(logs);
    } catch (err) {
      return res.serverError(err);
    }
  }

};
