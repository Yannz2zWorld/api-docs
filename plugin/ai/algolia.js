'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI Algolia Agent Studio",
  category: "Ai",
  path: "/api/ai/algolia",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Conversational search and AI assistant powered by Algolia Agent Studio with multi-turn support and suggestions.",
  parameters: [
    {name: "text",required: true,description: "Message or question for Algolia Agent Studio"},
    {name: "sessionId",required: false,description: "Session ID for multi-turn chat (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/algolia', 'GET', values, cdn);
  }
};
