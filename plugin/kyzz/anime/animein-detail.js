'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Detail",
  category: "Anime",
  path: "/api/anime/animein/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail anime & episode",
  parameters: [{"name":"url","required":true,"example":"426"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/detail", 'GET', values, cdn);
  }
};
