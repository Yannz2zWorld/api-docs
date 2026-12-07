'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Search",
  category: "Anime",
  path: "/api/anime/dongha/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime/donghua di Dongha",
  parameters: [{"name":"q","required":true,"example":"naruto"},{"name":"page","required":false},{"name":"limit","required":false},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/search", 'GET', values, cdn);
  }
};
