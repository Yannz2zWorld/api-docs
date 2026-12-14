'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google AI Search",
  category: "Ai",
  path: "/api/ai/google",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Performs a Google search using its AI mode (Gemini Bard Frontend) to get a comprehensive answer.",
  parameters: [
    {name: "text",required: true,description: "Search query to submit to Google AI."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/google', 'GET', values, cdn);
  }
};
