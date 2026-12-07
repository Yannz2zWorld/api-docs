'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniList Search",
  category: "Anime",
  path: "/api/anime/anilist/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan judul di AniList",
  parameters: [{"name":"query","required":true,"example":"sword art online"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anilist/search", 'GET', values, cdn);
  }
};
