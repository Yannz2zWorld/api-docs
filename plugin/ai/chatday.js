'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "ChatDay AI",
  category: "Ai",
  path: "/api/ai/chatday",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with various AI models (GPT-4o, Claude, Gemini, etc.) via ChatDay.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"},
    {name: "model",required: false,description: "AI Model to use (e.g. openai/gpt-4o-mini)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chatday', 'GET', values, cdn);
  }
};
