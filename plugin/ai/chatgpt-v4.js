'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "ChatGPT (Anonymous)",
  category: "Ai",
  path: "/api/ai/chatgpt-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with OpenAI ChatGPT for free without login.",
  parameters: [
    {name: "prompt",required: true,description: "Prompt or query text"},
    {name: "chatId",required: false,description: "Chat conversation ID for continuing conversations"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chatgpt', 'GET', values, cdn);
  }
};
