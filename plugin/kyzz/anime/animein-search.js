'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Search",
  category: "Anime",
  path: "/api/anime/animein/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime",
  parameters: [{"name":"query","required":true,"example":"Naruto"},{"name":"page","required":false,"example":"0"},{"name":"sort","required":false,"example":"views","description":"pilihan: views, latest"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/search", 'GET', values, cdn);
  }
};
