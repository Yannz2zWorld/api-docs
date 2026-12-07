'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Stream",
  category: "Anime",
  path: "/api/anime/nontonanimeid/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail streaming episode anime, list server, download links, dan navigasi episode",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/stream", 'GET', values, cdn);
  }
};
