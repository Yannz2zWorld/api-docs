'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeLovers Search",
  category: "Anime",
  path: "/api/anime/animelovers/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari judul anime di AnimeLovers V3",
  parameters: [{"name":"q","required":true,"example":"naruto"},{"name":"page","required":false},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animelovers/search", 'GET', values, cdn);
  }
};
