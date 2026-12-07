'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "9Anime Detail",
  category: "Anime",
  path: "/api/anime/9anime/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail informasi dan episode list anime dari 9Anime",
  parameters: [{"name":"slug","required":true,"example":"naruto-76396"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/9anime/detail", 'GET', values, cdn);
  }
};
