const decide = require('../core/decision/decide');
const guardrails = require('../core/decision/guardrails');

module.exports = async function runDecision({
  tenantId,
  decisionType,
  entityId,
  contextSnapshot,
  aiModel,
  policy,
  executor,
  auditRepo
}) {
  console.log("Running decision:", decisionType, "for tenant:", tenantId, "entityId:", entityId);
  const aiDecision = await decide({
    aiModel,
    context: contextSnapshot
  });

  const guardrailResult = guardrails({
    aiDecision,
    policy,
    context: contextSnapshot
  });

  if(!executor) {
    console.log(decisionType);
    await auditRepo.recordDemo({
      decisionType,
      inputSnapshot: contextSnapshot,
      aiDecision,
      guardrailResult
    });

    return {
      decision: guardrailResult.finalDecision,
      confidence: aiDecision.confidence,
      violations: guardrailResult.violations,
      demo: true
    };
  }else{
    const executionResult = await executor.execute({
      decision: guardrailResult.finalDecision,
      entityId,
      meta: {
        confidence: aiDecision.confidence,
        reasonCodes: aiDecision.reason_codes
      }
    });


    await auditRepo.record({
      tenantId,
      decisionType,
      entityId,
      inputSnapshot: contextSnapshot,
      aiDecision,
      guardrailResult,
      executionResult,
      modelVersion: aiModel.version,
      policyVersion: policy.version
    }); 
    return {
      decision: guardrailResult.finalDecision,
      confidence: aiDecision.confidence
    };
  }
};
