'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI Felo",
  category: "Ai",
  path: "/api/ai/felo",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Felo AI conversational search engine with session memory and OpenAPI support.",
  parameters: [
    {name: "text",required: true,description: "Search query to submit to Felo AI."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."},
    {name: "turnstile_token",required: false,description: "Cloudflare Turnstile session token if bypassing web verification."},
    {name: "felo_key",required: false,description: "Official Felo OpenAPI key for direct server-to-server queries."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/felo', 'GET', values, cdn);
  }
};
