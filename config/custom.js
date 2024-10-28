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

  // SQL_DB:{
  //   dbType: "mysql",
  //   user: 'sql12725872',
  //   host: 'sql12.freesqldatabase.com',
  //   database: 'sql12725872',
  //   password: '***REMOVED***',
  //   port: 3306, // default PostgreSQL port
  // },

  GOOGLE: {
    CLIENT_ID: "963508048830-1n1sgll8ufmpon9gg8ul44gm37rjnolj.apps.googleusercontent.com",
    CLIENT_SECRET: "***REMOVED***",
  },

  SQL_DB:{
    dbType: "postgres",
    user: 'odoo',
    host: 'localhost',
    database: 'ecpms-prod',
    password: 'pass',
    port: 5432, // default PostgreSQL port
  },

  // postgresql://demo123:GuVym45v3yt2Uss53IwLzyHuU9qd3Y06@dpg-cqu9i4jv2p9s73d3mtdg-a.singapore-postgres.render.com/testdb_2wby
  /*SQL_DB:{
    dbType: "postgres",
    user: 'demo123',
    host: 'dpg-cqu9i4jv2p9s73d3mtdg-a.singapore-postgres.render.com',
    database: 'testdb_2wby',
    password: '***REMOVED***',
    port: 5432, // default PostgreSQL port
    is_ssl: true
  },*/

  /*ODOO: {
    host: 'localhost',
    port: 8069,
    db: 'ecmps',
    username: 'admin',
    password: 'admin'
  },*/

  /*ODOO: {
    https: true,
    host: 'odoo-164786-0.cloudclusters.net',
    db: 'eCPMS',
    username: 'vipin@astratechsystems.com',
    password: '***REMOVED***'
  },*/

  ODOO: {
    https: true,
    host: 'odoo-171419-0.cloudclusters.net',
    db: 'admin',
    username: 'vipin@astratechsystems.com',
    password: '***REMOVED***',
    url: 'https://odoo-171419-0.cloudclusters.net'
  },

  SHOPIFY: {
    shop_name: "6cdc10-40",

    admin_token: "***REMOVED***",

    store_token: "***REMOVED***",

    api_key: "***REMOVED***",

    api_secret_key: "***REMOVED***"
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
