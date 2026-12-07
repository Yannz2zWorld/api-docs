'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Blackbox AI",
  category: "Ai",
  path: "/api/ai/blackbox",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan Blackbox AI, fokus buat pertanyaan teknis/coding",
  parameters: [{"name":"q","required":true,"example":"buatkan fungsi sorting php"},{"name":"prompt","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/blackbox", 'GET', values, cdn);
  }
};
