'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DeepAI Multi-Model",
  category: "Ai",
  path: "/api/ai/deepai-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with state-of-the-art models (DeepSeek, Gemini, Llama, GPT) via DeepAI.",
  parameters: [
    {name: "text",required: true,description: "Message or question for the AI"},
    {name: "model",required: false,example: "standard",description: "AI model choice (default: standard)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/deepai', 'GET', values, cdn);
  }
};
