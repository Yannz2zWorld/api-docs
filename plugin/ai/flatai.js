'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "FlatAI Chatbot",
  category: "Ai",
  path: "/api/ai/flatai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Free AI chatbot based on DeepSeek-V3 from flatai.org.",
  parameters: [
    {name: "text",required: true,description: "The prompt or question to ask the AI."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/flatai', 'GET', values, cdn);
  }
};
