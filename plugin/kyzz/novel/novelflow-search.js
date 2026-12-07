'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Novelflow Search",
  category: "Novel",
  path: "/api/novel/novelflow/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel di Novelflow berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"ceo"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelflow/search", 'GET', values, cdn);
  }
};
