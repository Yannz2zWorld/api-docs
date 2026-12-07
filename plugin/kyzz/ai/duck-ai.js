'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Duck AI",
  category: "Ai",
  path: "/api/ai/duck-ai",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan DuckDuckGo AI (Duck AI)",
  parameters: [{"name":"prompt","required":true,"example":"Halo, ceritakan tentang kecerdasan buatan"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/duck-ai", 'GET', values, cdn);
  }
};
