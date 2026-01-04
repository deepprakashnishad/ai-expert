/**
 * Policy Mappings
 * (sails.config.policies)
 *
 * Policies are simple functions which run **before** your actions.
 *
 * For more information on configuring policies, check out:
 * https://sailsjs.com/docs/concepts/policies
 */

module.exports.policies = {
  InvoiceDecisionController: {
    decide: 'featureEntitlement'
  },
  IntelligenceController: {
    analyze: 'featureEntitlement'
  },
  AdminTenantController: {
    '*': 'isAdmin'
  },

  AdminTenantFeatureController: {
    '*': 'isAdmin'
  },

  AdminTenantPolicyController: {
    '*': 'isAdmin'
  },

  AdminAuditLogController: {
    '*': 'isAdmin'
  }
};
