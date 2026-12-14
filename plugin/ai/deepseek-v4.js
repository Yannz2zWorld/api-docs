'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DeepSeek AI V4 Flash",
  category: "Ai",
  path: "/api/ai/deepseek/v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with DeepSeek V4 Flash AI model featuring advanced thinking and reasoning.",
  parameters: [
    {name: "text",required: true,description: "Message or question for the AI"},
    {name: "system",required: false,description: "System role instructions for the AI (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/deepseek/v4', 'GET', values, cdn);
  }
};
