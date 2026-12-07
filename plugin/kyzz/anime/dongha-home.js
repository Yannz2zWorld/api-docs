'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Home",
  category: "Anime",
  path: "/api/anime/dongha/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Home feed Dongha",
  parameters: [{"name":"limit","required":false},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/home", 'GET', values, cdn);
  }
};
