const OpenAI = require('openai');
const invoicePrompt =
  require('../prompts/invoiceDecisionPrompt');

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

module.exports = {

  name: "openai",

  async evaluate({ decisionType, contextSnapshot, modelConfig }) {

    let promptBuilder;

    switch (decisionType) {
      case "invoice_approval":
        promptBuilder = invoicePrompt;
        break;
      default:
        throw new Error(`No prompt for ${decisionType}`);
    }

    const messages = promptBuilder(contextSnapshot);

    const response = await client.chat.completions.create({
      model: modelConfig?.model || "gpt-4.1",
      temperature: 0,
      messages
    });

    const content = response.choices[0].message.content;

    // MUST be valid JSON — no text allowed
    return JSON.parse(content);
  }
};
