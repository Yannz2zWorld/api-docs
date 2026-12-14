'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI Webpilot",
  category: "Ai",
  path: "/api/ai/webpilot",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Web-searching conversational artificial intelligence assistant via Webpilot API with multi-turn session support.",
  parameters: [
    {name: "text",required: true,description: "Search query keyword or question for WebPilot AI"},
    {name: "sessionId",required: false,description: "Session ID for multi-turn chat (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/webpilot', 'GET', values, cdn);
  }
};
