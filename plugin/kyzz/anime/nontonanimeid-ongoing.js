'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Ongoing",
  category: "Anime",
  path: "/api/anime/nontonanimeid/ongoing",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime yang sedang tayang (ongoing)",
  parameters: [{"name":"page","required":false,"example":"1"},{"name":"sort","required":false,"example":"date"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/ongoing", 'GET', values, cdn);
  }
};
