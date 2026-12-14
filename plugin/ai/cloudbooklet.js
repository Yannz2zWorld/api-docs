'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cloudbooklet Chat",
  category: "Ai",
  path: "/api/ai/cloudbooklet",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Interact with Cloudbooklet's AI with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "system",required: false,description: "System prompt instructions"},
    {name: "chatId",required: false,description: "Chat session ID for conversational memory"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/cloudbooklet', 'GET', values, cdn);
  }
};
