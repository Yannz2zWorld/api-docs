'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Popular",
  category: "Anime",
  path: "/api/anime/nontonanimeid/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime terpopuler",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/popular", 'GET', values, cdn);
  }
};
