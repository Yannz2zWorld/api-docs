'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Microsoft Copilot AI",
  category: "Ai",
  path: "/api/ai/copilot",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Microsoft Copilot AI, supports Web Search, Study Mode, Conversation, and Vision.",
  parameters: [
    {name: "text",required: false,description: "Prompt or query text"},
    {name: "mode",required: false,example: "search",description: "AI mode: search, study, default (default: search)"},
    {name: "conversationId",required: false,description: "Conversation ID for continuing chat"},
    {name: "imageUrl",required: false,description: "Optional image URL for Vision analysis"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/copilot', 'GET', values, cdn);
  }
};
