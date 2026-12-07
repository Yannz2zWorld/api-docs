'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Detail",
  category: "Streaming",
  path: "/api/streaming/nontondrama/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail lengkap, poster, rating, dan link streaming drama NontonDrama",
  parameters: [{"name":"slug","required":true,"example":"karl-2025"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/detail", 'GET', values, cdn);
  }
};
