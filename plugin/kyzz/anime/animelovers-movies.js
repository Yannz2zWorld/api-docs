'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers movies",
  category: "Anime",
  path: "/api/anime/animelovers/movies",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime movie di AnimeLovers V3",
  parameters: [{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/movies", 'GET', values, cdn);
  }
};
