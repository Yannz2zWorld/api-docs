'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Melolo Drama Search",
  category: "Streaming",
  path: "/api/streaming/melolo/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari drama pendek / short drama dari platform Melolo",
  parameters: [{"name":"query","required":true,"example":"Boss"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/melolo/search", 'GET', values, cdn);
  }
};
