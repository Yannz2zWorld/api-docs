'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Random Anime",
  category: "Anime",
  path: "/api/anime/mal/random",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil 1 anime acak dari MyAnimeList",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/random", 'GET', values, cdn);
  }
};
