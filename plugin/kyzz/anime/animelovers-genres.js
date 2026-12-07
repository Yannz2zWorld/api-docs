'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Genres",
  category: "Anime",
  path: "/api/anime/animelovers/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar 48 genre AnimeLovers V3",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/genres", 'GET', values, cdn);
  }
};
