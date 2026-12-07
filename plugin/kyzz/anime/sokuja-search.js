'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sokuja Search Anime",
  category: "Anime",
  path: "/api/anime/sokuja/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan query di Sokuja",
  parameters: [{"name":"query","required":true,"example":"boruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/sokuja/search", 'GET', values, cdn);
  }
};
