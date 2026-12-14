'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Public AI",
  category: "Ai",
  path: "/api/ai/publicai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Ask a question to Public AI (Apertus Swiss AI model) with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Question or prompt to send to Public AI."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/publicai', 'GET', values, cdn);
  }
};
