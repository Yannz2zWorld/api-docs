'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Chrunos AI",
  category: "Ai",
  path: "/api/ai/chrunos",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat AI based on Chrunos conversational model with Dragonfly session support via chatId.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "chatId",required: false,description: "Chat session ID for conversational memory"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chrunos', 'GET', values, cdn);
  }
};
