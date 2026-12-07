'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Latest",
  category: "Streaming",
  path: "/api/streaming/nontondrama/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar serial drama dan film rilisan terbaru di NontonDrama",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/latest", 'GET', values, cdn);
  }
};
