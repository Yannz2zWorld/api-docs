'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI Bota",
  category: "Ai",
  path: "/api/ai/bota",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bota.chat multi-turn conversational AI with web search and Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Message or question for Bota AI"},
    {name: "sessionId",required: false,description: "Session ID for multi-turn chat (optional)"},
    {name: "webSearch",required: false,example: "true",description: "Enable web search for real-time information (default: false)"},
    {name: "model",required: false,example: "default-model",description: "Bota AI model (default: default-model)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/bota', 'GET', values, cdn);
  }
};
