'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Detik News Search",
  category: "Berita",
  path: "/api/news/detik/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari berita di Detik.com berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"indonesia"},{"name":"limit","required":false,"example":"10"},{"name":"detail","required":false,"example":"false","description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/detik/search", 'GET', values, cdn);
  }
};
