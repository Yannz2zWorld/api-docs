'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mangasusu Read Chapter",
  category: "Manga",
  path: "/api/manga/mangasusu/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh gambar halaman chapter komik dari Mangasusu",
  parameters: [{"name":"chapter","required":true,"example":"secret-class-chapter-320"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangasusu/read", 'GET', values, cdn);
  }
};
