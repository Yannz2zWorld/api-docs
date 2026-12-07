'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Season Episodes",
  category: "Anime",
  path: "/api/anime/dongha/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar episode berdasarkan season_id Dongha",
  parameters: [{"name":"season_id","required":true,"example":"1"},{"name":"page","required":false},{"name":"limit","required":false},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/episodes", 'GET', values, cdn);
  }
};
