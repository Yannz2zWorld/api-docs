'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Schedule",
  category: "Anime",
  path: "/api/anime/nontonanimeid/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan jadwal rilis harian anime di NontonAnimeID",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/schedule", 'GET', values, cdn);
  }
};
