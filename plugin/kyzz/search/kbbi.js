'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "KBBI Dictionary Search",
  category: "Search",
  path: "/api/search/kbbi",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari definisi kata di Kamus Besar Bahasa Indonesia (KBBI)",
  parameters: [{"name":"query","required":true,"example":"halo"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/kbbi", 'GET', values, cdn);
  }
};
