'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kompas News",
  category: "Berita",
  path: "/api/news/kompas",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil berita Kompas.com berdasarkan kategori pilihan",
  parameters: [{"name":"kategori","required":false,"example":"terbaru","description":"pilihan: terbaru, news, nasional, megapolitan, global, money, tekno, otomotif, bola, lifestyle, health"},{"name":"limit","required":false,"example":"10"},{"name":"detail","required":false,"example":"false","description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/kompas", 'GET', values, cdn);
  }
};
