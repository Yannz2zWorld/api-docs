'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Latest",
  category: "Anime",
  path: "/api/anime/animein/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime rilis terbaru",
  parameters: [{"name":"page","required":false,"example":"0"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/latest", 'GET', values, cdn);
  }
};
