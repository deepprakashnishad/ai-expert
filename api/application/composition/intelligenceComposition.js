const runIntelligence = require('./../runIntelligence');

const erpRegistry =
  require('../../infrastructure/erp/erpRegistry');
const policyRepo =
  require('../../infrastructure/policy/policyRepository');
const aiComposer =
  require('../../infrastructure/ai/openaiComposer');

module.exports = async function executeIntelligence({ tenantId }) {

  // Resolve ports dynamically
  const leadSource = erpRegistry.getResolvedExecutor("leadSource", tenantId);
  const writeback = erpRegistry.getResolvedExecutor("writeback", tenantId);

  // Load policy
  const policy = await policyRepo.getPolicy({ tenantId });

  // Execute use-case
  return runIntelligence({
    leadSource,
    writeback,
    composer: aiComposer,
    policy
  });
};
