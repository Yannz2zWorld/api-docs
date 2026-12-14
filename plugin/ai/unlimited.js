'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Unlimited AI Chat",
  category: "Ai",
  path: "/api/ai/unlimited",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "AI Chat with reasoning model from unlimitedai.chat with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Your question or prompt"},
    {name: "chatId",required: false,description: "Session ID for multi-turn conversations"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/unlimited', 'GET', values, cdn);
  }
};
