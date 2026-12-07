'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Detail",
  category: "Anime",
  path: "/api/anime/nontonanimeid/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail anime, metadata, synopsis, genres, dan list episodes",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/detail", 'GET', values, cdn);
  }
};
