'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HentaiTV Trending",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaitv/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar video episode hentai anime yang sedang trending di Hentai.tv",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaitv/trending", 'GET', values, cdn);
  }
};
