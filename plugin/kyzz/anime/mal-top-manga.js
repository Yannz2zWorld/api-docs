'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Top Manga",
  category: "Anime",
  path: "/api/anime/mal/top-manga",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ranking manga terbaik sepanjang masa dari MyAnimeList",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/top-manga", 'GET', values, cdn);
  }
};
