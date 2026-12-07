'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Series",
  category: "Anime",
  path: "/api/anime/dongha/series",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail series dan seasons Dongha",
  parameters: [{"name":"id","required":true,"example":"1"},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/series", 'GET', values, cdn);
  }
};
