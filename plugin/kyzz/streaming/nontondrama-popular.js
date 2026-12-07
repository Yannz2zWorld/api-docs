'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Popular",
  category: "Streaming",
  path: "/api/streaming/nontondrama/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar serial drama dan film paling populer di NontonDrama",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/popular", 'GET', values, cdn);
  }
};
