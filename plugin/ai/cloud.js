'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cloud AI",
  category: "Ai",
  path: "/api/ai/cloud",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Cloud 3.5 Haiku, supports Web Search.",
  parameters: [
    {name: "prompt",required: true,description: "Prompt or query text"},
    {name: "webSearch",required: false,example: "true",description: "Select 'true' to enable Web Search"},
    {name: "chatId",required: false,description: "Chat session ID for conversational memory"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/cloud', 'GET', values, cdn);
  }
};
