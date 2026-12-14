'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mistral AI",
  category: "Ai",
  path: "/api/ai/mistral",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Mistral AI using session credentials or auto-rotation via Emailnator.",
  parameters: [
    {name: "text",required: true,description: "Prompt message for Mistral AI."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/mistral', 'GET', values, cdn);
  }
};
