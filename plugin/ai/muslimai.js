'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Muslim AI",
  category: "Ai",
  path: "/api/ai/muslimai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Quran-based Q&A using MuslimAI with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Quran-based question or topic query."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/muslimai', 'GET', values, cdn);
  }
};
