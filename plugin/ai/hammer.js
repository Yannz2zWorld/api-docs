'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI Hammer",
  category: "Ai",
  path: "/api/ai/hammer",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Luna Character AI powered by Hammer AI with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Prompt message to send to Luna character AI."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/hammer', 'GET', values, cdn);
  }
};
