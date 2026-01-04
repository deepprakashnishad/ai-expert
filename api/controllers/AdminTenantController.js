const { generateTenantKey } =
  require('../services/TenantKeyGenerator');

module.exports = {

  async create(req, res) {
    try {
      const { name, status } = req.body;

      if (!name) {
        return res.badRequest("tenantId and name are required");
      }

      const tenantId = await generateTenantKey(name);

      console.log('Generated tenantId:', tenantId);

      const tenant = await Tenant.create({
        name,
        tenantId,
        status: status || 'ACTIVE'
      }).fetch();

      return res.ok(tenant);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async list(req, res) {
    try {
      const tenants = await Tenant.find().sort('createdAt DESC');
      return res.ok(tenants);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async get(req, res) {
    try {
      const tenant = await Tenant.findOne({ id: req.params.id });
      if (!tenant) return res.notFound();

      return res.ok(tenant);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async update(req, res) {
    try {
      const tenant = await Tenant.updateOne({ id: req.params.id })
        .set(req.body);

      if (!tenant) return res.notFound();

      return res.ok(tenant);
    } catch (err) {
      return res.serverError(err);
    }
  },

  async delete(req, res) {
    try {
      await Tenant.destroyOne({ id: req.params.id });
      return res.ok({ deleted: true });
    } catch (err) {
      return res.serverError(err);
    }
  }

};
