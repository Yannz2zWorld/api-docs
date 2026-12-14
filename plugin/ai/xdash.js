'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "XDash AI Search & Multi-turn Chat",
  category: "Ai",
  path: "/api/ai/xdash",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Powerful AI search and conversational assistant with web search and multi-turn session support.",
  parameters: [
    {name: "text",required: true,description: "Question or search query for xDash AI"},
    {name: "sessionId",required: false,description: "Session ID for ongoing multi-turn chat (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/xdash', 'GET', values, cdn);
  }
};
