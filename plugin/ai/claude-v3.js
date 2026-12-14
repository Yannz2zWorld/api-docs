'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Claude AI",
  category: "Ai",
  path: "/api/ai/claude-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Claude Haiku 4.5 via Overchat API.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "chatId",required: false,description: "Chat session ID for continuing conversation"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/claude', 'GET', values, cdn);
  }
};
