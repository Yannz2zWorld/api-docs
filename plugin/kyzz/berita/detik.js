'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Detik News",
  category: "Berita",
  path: "/api/news/detik",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil berita Detik.com berdasarkan kategori pilihan",
  parameters: [{"name":"kategori","required":false,"example":"terpopuler","description":"pilihan: terpopuler, terbaru, finance, sport, oto, health, travel"},{"name":"limit","required":false,"example":"10"},{"name":"detail","required":false,"example":"false","description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/detik", 'GET', values, cdn);
  }
};
