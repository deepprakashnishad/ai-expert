const messageComposer =
  require('../../services/MessageComposerService');

module.exports = {
  async compose(lead, intelligence) {
    return messageComposer.composeFollowup(lead, intelligence);
  }
};
