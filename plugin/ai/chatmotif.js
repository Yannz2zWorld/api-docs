'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI ChatMotif",
  category: "Ai",
  path: "/api/ai/chatmotif",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Motif 3 conversational AI by MotifTech with multi-turn conversation and reasoning effort levels.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "sessionId",required: false,description: "Session ID for continuing chat"},
    {name: "level",required: false,example: "small",description: "Reasoning effort level (small | medium | high, default: small)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chatmotif', 'GET', values, cdn);
  }
};
