'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AI Prompt Generator",
  category: "Ai",
  path: "/api/ai/prompt-generator",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate prompt AI (English & Indonesia) dari deskripsi singkat",
  parameters: [{"name":"text","required":true,"example":"king biologi"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/prompt-generator", 'GET', values, cdn);
  }
};
