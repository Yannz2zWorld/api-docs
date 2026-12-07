'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webnovel Categories",
  category: "Novel",
  path: "/api/novel/webnovel/categories",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar kategori & genre resmi dari Webnovel (1: Novel, 2: Comic)",
  parameters: [{"name":"type","required":false,"example":"1","description":"pilihan: 1, 2"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/webnovel/categories", 'GET', values, cdn);
  }
};
