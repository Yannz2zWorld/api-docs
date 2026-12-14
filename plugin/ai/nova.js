'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Nova AI",
  category: "Ai",
  path: "/api/ai/nova",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "AI chatbot powered by Nova AI Android API with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "The text prompt or question to send."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/nova', 'GET', values, cdn);
  }
};
