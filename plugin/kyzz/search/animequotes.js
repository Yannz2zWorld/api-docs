'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anime Quotes",
  category: "Search",
  path: "/api/search/animequotes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari kutipan / kata-kata bijak anime dari Otakotaku",
  parameters: [{"name":"query","required":true,"example":"naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/animequotes", 'GET', values, cdn);
  }
};
