'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers ongoing",
  category: "Anime",
  path: "/api/anime/animelovers/ongoing",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime ongoing di AnimeLovers V3",
  parameters: [{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/ongoing", 'GET', values, cdn);
  }
};
