module.exports = {
  async listDemo(req, res) {
    try {
      // Pagination: fixed page size of 20
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = 20;
      const offset = (page - 1) * limit;

      // Optional filters
      const { decisionType } = req.query;
      const where = {};
      if (decisionType) where.decisionType = decisionType;

      const total = await DemoAudit.count(where);

      const items = await DemoAudit.find(where)
        .sort('createdAt DESC')
        .limit(limit)
        .skip(offset);

      return res.ok({
        page,
        perPage: limit,
        total,
        data: items
      });
    } catch (err) {
      return res.serverError(err);
    }
  }
};
