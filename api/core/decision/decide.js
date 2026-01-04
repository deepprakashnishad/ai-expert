module.exports = function decide({ aiModel, context }) {
  // aiModel is injected (never imported)
  return aiModel.evaluate(context);
};
