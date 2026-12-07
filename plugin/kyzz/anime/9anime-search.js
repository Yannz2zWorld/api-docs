'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "9Anime Search",
  category: "Anime",
  path: "/api/anime/9anime/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan query di 9Anime",
  parameters: [{"name":"query","required":true,"example":"naruto"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/9anime/search", 'GET', values, cdn);
  }
};
