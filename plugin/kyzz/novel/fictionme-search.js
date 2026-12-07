'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Search",
  category: "Novel",
  path: "/api/novel/fictionme/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel di FictionMe berdasarkan kata kunci / judul",
  parameters: [{"name":"query","required":true,"example":"mate"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/search", 'GET', values, cdn);
  }
};
