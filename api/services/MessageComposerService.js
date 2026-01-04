const axios = require('axios');

async function composeFollowup(lead, intelligence) {
  const prompt = `
You are a professional sales assistant.

Generate a short, polite follow-up message.

Lead details:
- Status: ${lead.status}
- Deal value: ${lead.value}
- Priority: ${intelligence.priority}

Tone:
- Friendly
- Professional
- Non-pushy
- One clear call to action

Output only the message text.
`;

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4
    },
    {
      headers: {
        Authorization: `Bearer ${sails.config.ai.openaiKey}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content.trim();
}

module.exports = {
  composeFollowup
};
