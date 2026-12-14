'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Dola AI",
  category: "Ai",
  path: "/api/ai/dola",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Conversational AI assistant powered by Dola AI via Puppeteer.",
  parameters: [
    {name: "text",required: true,description: "Input prompt or question for Dola AI"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/dola', 'GET', values, cdn);
  }
};
