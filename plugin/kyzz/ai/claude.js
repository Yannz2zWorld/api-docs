'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Claude AI V2",
  category: "Ai",
  path: "/api/ai/claude-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan model Claude Haiku AI",
  parameters: [{"name":"prompt","required":true,"example":"Halo Claude, ceritakan tentang dirimu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/claude", 'GET', values, cdn);
  }
};
