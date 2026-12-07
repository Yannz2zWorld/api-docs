'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Latest Episodes",
  category: "Anime",
  path: "/api/anime/dongha/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Episode terbaru di Dongha",
  parameters: [{"name":"page","required":false},{"name":"limit","required":false},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/latest", 'GET', values, cdn);
  }
};
