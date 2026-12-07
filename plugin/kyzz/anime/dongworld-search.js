'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongworld Search",
  category: "Anime",
  path: "/api/anime/dongworld/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari donghua berdasarkan judul di Dongworld",
  parameters: [{"name":"query","required":true,"example":"swallowed star"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongworld/search", 'GET', values, cdn);
  }
};
