'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CNN Indonesia News",
  category: "Berita",
  path: "/api/news/cnn",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil berita CNN Indonesia berdasarkan kategori pilihan",
  parameters: [{"name":"kategori","required":false,"example":"terbaru","description":"pilihan: terbaru, nasional, internasional, ekonomi, olahraga, teknologi, hiburan, gaya-hidup"},{"name":"limit","required":false,"example":"10"},{"name":"detail","required":false,"example":"false","description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/cnn", 'GET', values, cdn);
  }
};
