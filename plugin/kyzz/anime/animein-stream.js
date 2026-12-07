'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Stream",
  category: "Anime",
  path: "/api/anime/animein/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Link streaming video episode",
  parameters: [{"name":"url","required":true,"example":"7364"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/stream", 'GET', values, cdn);
  }
};
