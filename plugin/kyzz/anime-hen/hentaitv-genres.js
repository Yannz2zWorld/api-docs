'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai.tv Genres List",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaitv/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar genre & kategori di Hentai.tv",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaitv/genres", 'GET', values, cdn);
  }
};
