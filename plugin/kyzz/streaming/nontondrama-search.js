'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Search",
  category: "Streaming",
  path: "/api/streaming/nontondrama/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari serial drama atau movie di NontonDrama berdasarkan judul atau tahun",
  parameters: [{"name":"query","required":true,"example":"Karl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/search", 'GET', values, cdn);
  }
};
