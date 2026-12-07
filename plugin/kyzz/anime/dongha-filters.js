'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Filters",
  category: "Anime",
  path: "/api/anime/dongha/filters",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar kategori dan genre Dongha",
  parameters: [{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/filters", 'GET', values, cdn);
  }
};
