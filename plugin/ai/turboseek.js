'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TurboSeek AI",
  category: "Ai",
  path: "/api/ai/turboseek",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Searches for an answer using TurboSeek AI.",
  parameters: [
    {name: "text",required: true,description: "text"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/turboseek', 'GET', values, cdn);
  }
};
