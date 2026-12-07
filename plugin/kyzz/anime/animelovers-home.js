'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers home",
  category: "Anime",
  path: "/api/anime/animelovers/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Beranda AnimeLovers V3 (trending, ongoing, movies, banner)",
  parameters: [{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/home", 'GET', values, cdn);
  }
};
