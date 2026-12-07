'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Qwen AI",
  category: "Ai",
  path: "/api/ai/qwen",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan model Qwen AI (Alibaba)",
  parameters: [{"name":"prompt","required":true,"example":"Buat fungsi JavaScript untuk membalikkan string"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/qwen", 'GET', values, cdn);
  }
};
