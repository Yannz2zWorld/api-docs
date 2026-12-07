'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Antara News",
  category: "Berita",
  path: "/api/news/antara",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil berita dari ANTARA News",
  parameters: [{"name":"kategori","required":false,"example":"terkini","description":"pilihan: terkini, top-news, politik, hukum, ekonomi, finansial, bisnis, bursa, metro, kriminalitas, sepakbola, olahraga, humaniora, lifestyle, hiburan, dunia, internasional, asean, infografik, tekno, otomotif, warta-bumi, rilis-pers, foto, video"},{"name":"limit","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/antara", 'GET', values, cdn);
  }
};
