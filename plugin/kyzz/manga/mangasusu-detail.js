'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mangasusu Detail",
  category: "Manga",
  path: "/api/manga/mangasusu/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan informasi lengkap manga/manhwa beserta sinopsis, genre, dan daftar seluruh chapter dari Mangasusu",
  parameters: [{"name":"slug","required":true,"example":"secret-class"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangasusu/detail", 'GET', values, cdn);
  }
};
