module.exports = {
  async record(payload) {
    return DecisionAudit.create(payload);
  },

  async recordDemo(payload) {
    return DemoAudit.create(payload);
  }
};
