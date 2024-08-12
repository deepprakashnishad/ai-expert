/**
 * Custom configuration
 * (sails.config.custom)
 *
 * One-off settings specific to your application.
 *
 * For more information on custom configuration, visit:
 * https://sailsjs.com/config/custom
 */

module.exports.custom = {

  /***************************************************************************
  *                                                                          *
  * Any other custom config this Sails app should use during development.    *
  *                                                                          *
  ***************************************************************************/
  // sendgridSecret: '***REMOVED***',
  // stripeSecret: '***REMOVED***',
  //

  baseUrl: "http://localhost:1337",

  OPEN_API_KEY: "***REMOVED***",//"***REMOVED***",

  BARD_API_KEY: "***REMOVED***",

  PINECONE_API_KEY: "***REMOVED***",

  RAGDOC: "55Ggb3N3rYT4GdUb370qJmH1Nlfm_o169Udjjjl6ESSZRn1tW4hUzg",

  /*SQL_DB:{
    user: 'postgres',
    host: 'ecpms.cbsugemiw2rk.us-east-2.rds.amazonaws.com',
    database: 'ecpms',
    password: '***REMOVED***',
    port: 5432, // default PostgreSQL port
  },*/

  SQL_DB:{
    user: 'demo',
    host: 'localhost',
    database: 'ecmps',
    password: 'demo',
    port: 5432, // default PostgreSQL port
  },

  // ODOO: {
  //   host: 'localhost',
  //   port: 8069,
  //   db: 'ecmps',
  //   username: 'admin',
  //   password: 'admin'
  // },

  ODOO: {
    https: true,
    host: 'odoo-164786-0.cloudclusters.net',
    db: 'eCPMS',
    username: 'vipin@astratechsystems.com',
    password: '***REMOVED***'
  },

  ROCKET_CHAT: {

    USERNAME: "deepnishad",

    PASSWORD: 'nsNbtK7"wV5GPs]',

    BASE_URL: "http://localhost:3000",

    AUTH_URL: "/api/v1/login",
    
    MSG_HOOK: "/hooks/65fce148b3ca20e5728e4720/BjFvbpJRwPsQPknkbfKAgSckrEJJDbuxgMe6x8C5wR9ZC87q",

    SEND_MSG: "/api/v1/chat.sendMessage",
  }
};
