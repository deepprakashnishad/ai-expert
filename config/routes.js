/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

const { policies } = require("./policies");

module.exports.routes = {

  /***************************************************************************
  *                                                                          *
  * Make the view located at `views/homepage.ejs` your home page.            *
  *                                                                          *
  * (Alternatively, remove this and add an `index.html` file in your         *
  * `assets` directory)                                                      *
  *                                                                          *
  ***************************************************************************/

  '/': { view: 'pages/homepage' },
  '/dashboard': { view: 'pages/dashboard' },

  'POST /UserLogin': {controller: "UserLogin", action:"signup"},
  'POST /UserLogin/createUserOnBehalf': {controller: "UserLogin", action:"createUserOnBehalf"},
  
  'DELETE /UserLogin/:personId': {controller: "UserLogin", action:"delete"},
  'PUT /UserLogin': {controller: "UserLogin", action:"update"},
  'PUT /UserLogin/resetUserPasswordByAdmin': {controller: "UserLogin", action:"resetUserPasswordByAdmin"},
  'POST /UserLogin/login': {
      controller: "UserLogin", 
      action:"login"
  },
  'POST /UserLogin/resetPassword': {controller: "UserLogin", action:"sendResetPasswordCode"},
  'POST /UserLogin/requestOTP': {controller: "UserLogin", action:"requestOTP"},
  'POST /UserLogin/updatePasswordWithResetCode': {controller: "UserLogin", action:"updatePasswordWithResetCode"},
  'PATCH /UserLogin/updatePasswordWithOldPassword': {controller: "UserLogin", action:"updatePasswordWithOldPassword"},

  'POST /ai/textCompletion': { controller: 'ChatGPT', action: "callTextCompletions" },
  'POST /ai/createEmbeddings': { controller: 'ChatGPT', action: "createEmbeddings" },
  'POST /ai/customAIReply': { controller: 'ChatGPT', action: "customAIReply" },
  'POST /ai/translateQuestionInHtml': { controller: 'ChatGPT', action: "translateQuestionInHtml" },
  'POST /ai/genStrengthWeakness': { controller: 'ChatGPT', action: "genStrengthWeakness" },
  'POST /ai/dataCollector': { controller: 'ChatGPT', action: "dataCollector" },
  'POST /ai/technicalAnalysis': { controller: 'ChatGPT', action: "technicalAnalysis" },
  'POST /ai/softwareEngg': { controller: 'ChatGPT', action: "softwareEngg" },
  'POST /ai/softwareDeveloper': { controller: 'ChatGPT', action: "softwareDeveloper" },


  'POST /document/webScrapper': { controller: 'DocumentBuilder', action: "webScrapper" },
  'POST /document/pdfScrapper': { controller: 'DocumentBuilder', action: "pdfScrapper" },
  'POST /document/uploadFile': { controller: 'DocumentBuilder', action: "uploadFile" },
  'POST /document/updateClientId': { controller: 'DocumentBuilder', action: "updateClientId" },
  'GET /document/getUploadedDocuments': { controller: 'DocumentBuilder', action: "getUploadedDocuments" },
  'POST /document/deleteUploadedDocuments': { controller: 'DocumentBuilder', action: "deleteUploadedDocuments"},
  'GET /document/getDataEntries': {controller: 'DocumentBuilder', action: "getDataEntries"},
  'POST /document/saveDataEntry': {controller: 'DocumentBuilder', action: "saveDataEntry"},
  'POST /document/deleteDataEntry': {controller: 'DocumentBuilder', action: "deleteDataEntry"},

  'POST /RocketChat': { controller: 'RocketChat', action: "recieveUserMessage"},
  'POST /RocketChat/authenticate': { controller: 'RocketChat', action: "authenticate"},

  'POST /Agent': { controller: 'Agent', action: "create"},
  'PATCH /Agent': { controller: 'Agent', action: "update"},
  'PUT /Agent': { controller: 'Agent', action: "update"},
  'GET /Agent/:id': { controller: 'Agent', action: "get"},
  'GET /Agent': { controller: 'Agent', action: "list"},
  'DELETE /Agent/:id': { controller: 'Agent', action: "delete"},
  'POST /Agent/chat': { controller: 'Agent', action: "chat"},
  'POST /Agent/assignTools': { controller: 'Agent', action: "assignTools"},
  // 'POST /Agent/langchainAgentChat': { controller: 'Agent', action: "langchainAgentChat"},
  'POST /Agent/langGraphChat': { controller: 'Agent', action: "langGraphChat"},
  'POST /Agent/executeTool': { controller: 'Agent', action: "executeTool"},
  'POST /Agent/test': { controller: 'Agent', action: "test"},
  'POST /Agent/pdfTester': { controller: 'Agent', action: "pdfTester"},
  'POST /Agent/getMenuOptionsByKey': { controller: 'Agent', action: "getMenuOptionsByKey"},

  'POST /Tool': { controller: 'Tool', action: "create"},
  'PATCH /Tool': { controller: 'Tool', action: "update"},
  'PUT /Tool': { controller: 'Tool', action: "update"},
  'GET /Tool/:id': { controller: 'Tool', action: "get"},
  'GET /Tool': { controller: 'Tool', action: "list"},
  'DELETE /Tool/:id': { controller: 'Tool', action: "delete"},

  'POST /Review': { controller: 'Review', action: "create"},
  'GET /Review': { controller: 'Review', action: "get"},

  'GET /Generic/wake-up': {controller: "Generic", action:"wakeUp"},
  // 'POST /Generic/resetPassword': {controller: "Generic", action:"resetPassword"},
  'POST /Generic/updateAppData': {controller: "Generic", action: "updateAppData"},
  'GET /Generic/getEnv': {controller: "Generic", action: "getEnv"},
  'GET /Generic/getCurrentWorkingDirectory': {controller: "Generic", action: "getCurrentWorkingDirectory"},
  'GET /Generic/getChatHistory': {controller: "Generic", action: "getChatHistory"},

  'GET /auth/google': 'GoogleAuthController.authenticate',
  'GET /auth/google/callback': 'GoogleAuthController.callback',
  'POST /gmail/send-email': 'GoogleAuthController.sendEmail',

  //Admin APIs

  'POST /admin/tenants': { controller: 'AdminTenant', action: "create"},
  'GET /admin/tenants': { controller: 'AdminTenant', action: "list"},
  'PATCH /admin/tenants/:id': { controller: 'AdminTenant', action: "update"},
  'PUT /admin/tenants/:id': { controller: 'AdminTenant', action: "update"},
  'DELETE /admin/tenants/:id': { controller: 'AdminTenant', action: "delete"},
  'GET /admin/tenants/:id': { controller: 'AdminTenant', action: "get"},
  'POST /admin/tenants/:id/features': { controller: 'AdminTenantFeature', action: "update"},
  'GET /admin/tenants/:id/features': { controller: 'AdminTenantFeature', action: "get"},
  'GET /admin/tenants/:id/policies/:decisionType': { controller: 'AdminTenantPolicy', action: "get"},
  'PUT /admin/tenants/:id/policies/:decisionType': { controller: 'AdminTenantPolicy', action: "update"},

  'GET /admin/audit': { controller: 'AdminAuditLog', action: "list"},
  'GET /admin/audit/:id': { controller: 'AdminAuditLog', action: "get"},
  'GET /demo/audit': { controller: 'DemoAudit', action: "listDemo"},

  'GET /test/odoo/leads': 'TestOdooController.leads',
  'GET /intelligence/leads': 'IntelligenceController.analyze',
  'POST /intelligence/decision': { controller: 'Intelligence', action: 'process' },
  'POST /decisions/invoice/:invoiceId': 'InvoiceDecisionController.decide',
  'POST /demo/invoice-decision': {controller: 'DemoDecisionController', action: 'invoice'},

  // Webhook registration
  'POST /v1/webhooks': 'WebhookController.register',


  /***************************************************************************
  *                                                                          *
  * More custom routes here...                                               *
  * (See https://sailsjs.com/config/routes for examples.)                    *
  *                                                                          *
  * If a request to a URL doesn't match any of the routes in this file, it   *
  * is matched against "shadow routes" (e.g. blueprint routes).  If it does  *
  * not match any of those, it is matched against static assets.             *
  *                                                                          *
  ***************************************************************************/
};
