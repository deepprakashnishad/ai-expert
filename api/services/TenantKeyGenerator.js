const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 30);

async function generateTenantKey(name) {
  const baseKey = slugify(name);
  let tenantKey = baseKey;
  let counter = 1;

  while (await Tenant.findOne({ tenantKey })) {
    counter += 1;
    tenantKey = `${baseKey}-${counter}`;
  }

  return tenantKey;
}

module.exports = {
  generateTenantKey
};
