module.exports = function invoiceDecisionPrompt(context) {
  return [
    {
      role: "system",
      content: `
You are an automated decision system.
Return ONLY valid JSON.
No explanations.
No markdown.

Schema:
{
  "decision": "APPROVE | REJECT | ESCALATE",
  "confidence": number (0 to 1),
  "reason_codes": string[],
  "signals": object
}
`
    },
    {
      role: "user",
      content: JSON.stringify(context)
    }
  ];
};
