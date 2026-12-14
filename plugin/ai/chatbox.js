'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Chatbox AI",
  category: "Ai",
  path: "/api/ai/chatbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Chatbox AI supporting multi-turn conversation memory via roomId.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "roomId",required: false,description: "Room ID for continuing ongoing conversation"},
    {name: "modelId",required: false,description: "Model ID (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chatbox', 'GET', values, cdn);
  }
};
