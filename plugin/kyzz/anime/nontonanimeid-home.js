'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Home",
  category: "Anime",
  path: "/api/anime/nontonanimeid/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan data homepage NontonAnimeID (Episode Terbaru, Series Terbaru, Popular Series, Top Rating, Popular Summer)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/home", 'GET', values, cdn);
  }
};
