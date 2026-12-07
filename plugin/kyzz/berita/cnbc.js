'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CNBC Indonesia News",
  category: "Berita",
  path: "/api/news/cnbc",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil berita bisnis & ekonomi dari CNBC Indonesia berdasarkan kategori",
  parameters: [{"name":"kategori","required":false,"example":"news","description":"pilihan: news, market, investment, syariah, tech, lifestyle, opini, profil"},{"name":"limit","required":false,"example":"10"},{"name":"detail","required":false,"example":"false","description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/cnbc", 'GET', values, cdn);
  }
};
