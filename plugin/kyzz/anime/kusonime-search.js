'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kusonime Search",
  category: "Anime",
  path: "/api/anime/kusonime/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan judul di Kusonime",
  parameters: [{"name":"query","required":true,"example":"naruto"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/kusonime/search", 'GET', values, cdn);
  }
};
