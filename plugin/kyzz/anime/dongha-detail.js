'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dongha Detail",
  category: "Anime",
  path: "/api/anime/dongha/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail series Dongha berdasarkan ID / mal_id",
  parameters: [{"name":"id","required":true,"example":"20"},{"name":"email","required":false},{"name":"password","required":false},{"name":"token","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/dongha/detail", 'GET', values, cdn);
  }
};
