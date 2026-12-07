'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Popular",
  category: "Anime",
  path: "/api/anime/animein/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime terpopuler",
  parameters: [{"name":"page","required":false,"example":"0"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/popular", 'GET', values, cdn);
  }
};
