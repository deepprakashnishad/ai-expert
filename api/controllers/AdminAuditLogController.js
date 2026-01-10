module.exports = {

  async list(req, res) {
    try {
      // Pagination support
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      let perPage = Math.max(1, parseInt(req.query.perPage, 10) || 20);
      perPage = Math.min(perPage, 100); // cap to avoid heavy queries

      const { tenantId, decisionType } = req.query;

      const where = {};
      if (tenantId) where.tenantId = tenantId;
      if (decisionType) where.decisionType = decisionType;

      const total = await DecisionAudit.count(where);
      const offset = (page - 1) * perPage;

      const logs = await DecisionAudit.find(where)
        .sort('createdAt DESC')
        .limit(perPage)
        .skip(offset);

      return res.ok({ page, perPage, total, data: logs });
    } catch (err) {
      return res.serverError(err);
    }
  },

  async get(req, res) {
    try {
      const id = req.params.id;
      if (!id) {
        return res.badRequest({ error: 'id is required' });
      }

      const audit = await DecisionAudit.findOne({ id });
      if (!audit) {
        return res.notFound({ error: 'Audit record not found' });
      }

      return res.ok(audit);
    } catch (err) {
      return res.serverError(err);
    }
  },
};
