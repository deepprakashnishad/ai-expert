module.exports = {
  async execute({ decision }) {
    return {
      executed: false,
      action: decision,
      demo: true
    };
  }
};
