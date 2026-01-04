const axios = require('axios');

let sessionCookie = null;
let sessionUid = null;
let sessionExpiry = null;

module.exports = {

  async login() {
    if (sessionCookie && sessionExpiry && Date.now() < sessionExpiry) {
      return { cookie: sessionCookie, uid: sessionUid };
    }

    const payload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        db: sails.config.odoo.db,
        login: sails.config.odoo.username,
        password: sails.config.odoo.password
      },
      id: Date.now()
    };

    const response = await axios.post(
      `${sails.config.odoo.url}/web/session/authenticate`,
      payload,
      { withCredentials: true }
    );

    if (!response.data?.result?.uid) {
      throw new Error("Odoo login failed: UID missing");
    }

    const cookies = response.headers['set-cookie'];
    if (!cookies) {
      throw new Error("Odoo authentication failed: No session cookie");
    }

    sessionCookie = cookies.find(c => c.includes('session_id'));
    sessionUid = response.data.result.uid;
    sessionExpiry = Date.now() + (60 * 60 * 1000);

    sails.log.info("Odoo session established, uid:", sessionUid);

    return { cookie: sessionCookie, uid: sessionUid };
  },

  async request(payload) {
    const session = await this.login();

    const response = await axios.post(
      `${sails.config.odoo.url}/jsonrpc`,
      payload,
      {
        headers: {
          Cookie: session.cookie
        }
      }
    );

    return response.data;
  }
};
