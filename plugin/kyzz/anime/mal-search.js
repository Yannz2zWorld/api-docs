'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Search",
  category: "Anime",
  path: "/api/anime/mal/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime di MyAnimeList berdasarkan judul",
  parameters: [{"name":"query","required":true,"example":"Naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/search", 'GET', values, cdn);
  }
};
