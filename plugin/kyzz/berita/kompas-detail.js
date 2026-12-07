'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kompas News Detail",
  category: "Berita",
  path: "/api/news/kompas/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks isi artikel lengkap dari tautan berita Kompas.com",
  parameters: [{"name":"url","required":true,"example":"https://nasional.kompas.com/read/2026/10/31/20453331/mahfud-md-sebut-putusan-ma-soal-ijazah-gibran-berlaku-surut-ini"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/kompas/detail", 'GET', values, cdn);
  }
};
