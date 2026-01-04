const runDecision = require('./runDecision');

const aiService =
  require('../infrastructure/ai/aiService');
const policyRepo =
  require('../infrastructure/policy/policyRepository');
const auditRepo =
  require('../infrastructure/audit/auditRepository');
const erpRegistry =
  require('../infrastructure/erp/erpRegistry');

module.exports = async function runInvoiceDecision({
  tenantKey,
  entityRef,
  contextOverride,
  isDemo = false
}) {

  // 1. Resolve context source (ERP-agnostic)
  var invoiceContextSource;
  if(!contextOverride) {
    invoiceContextSource =
      await erpRegistry.getResolvedExecutor(
        'invoiceContextSource',
        tenantKey
      );
  }

  const contextSnapshot =
    contextOverride
      ? contextOverride
      : await invoiceContextSource.getContext({
          tenantKey,
          entityRef
        });

  // 2. Fetch policy
  const policy = await policyRepo.getDecisionPolicy({
    tenantKey,
    decisionType: 'invoice_approval'
  });

  // 3. Resolve executor (ERP-agnostic)
  const executor =
    isDemo
      ? null
      : await erpRegistry.getResolvedExecutor(
          'invoiceExecutor',
          tenantKey
        );

  // 4. Run generic decision
  return runDecision({
    tenantKey,
    decisionType: 'invoice_approval',
    entityRef,
    contextSnapshot,
    aiModel: {
      version: 'openai-gpt4.1',
      evaluate: (context) =>
        aiService.evaluateDecision({
          tenantKey,
          decisionType: 'invoice_approval',
          contextSnapshot: context,
          modelConfig: { model: 'gpt-4.1' }
        })
    },
    policy,
    executor,
    auditRepo,
    isDemo
  });
};
