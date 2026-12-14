'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "ChatHub AI",
  category: "Ai",
  path: "/api/ai/chathub",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "ChatHub AI GPT-3.5-Turbo.",
  parameters: [
    {name: "text",required: true,description: "Prompt or query text"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/chathub', 'GET', values, cdn);
  }
};
