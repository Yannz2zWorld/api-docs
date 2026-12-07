'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "9Anime Watch",
  category: "Anime",
  path: "/api/anime/9anime/watch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan streaming embed server anime dari 9Anime",
  parameters: [{"name":"slug","required":true,"example":"naruto-76396"},{"name":"ep","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/9anime/watch", 'GET', values, cdn);
  }
};
