'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Genres",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar seluruh genre/kategori yang tersedia di Hentai Haven",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/genres", 'GET', values, cdn);
  }
};
