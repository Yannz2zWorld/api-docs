'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Genres",
  category: "Anime",
  path: "/api/anime/nontonanimeid/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan semua list genre anime yang tersedia",
  parameters: [{"name":"sort","required":false,"example":"az"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/genres", 'GET', values, cdn);
  }
};
