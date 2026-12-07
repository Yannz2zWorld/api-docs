'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers trending",
  category: "Anime",
  path: "/api/anime/animelovers/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime trending di AnimeLovers V3",
  parameters: [{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/trending", 'GET', values, cdn);
  }
};
