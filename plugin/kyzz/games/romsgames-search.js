'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsGames Search",
  category: "Games",
  path: "/api/game/romsgames/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari game ROM retro di RomsGames berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"pokemon&page=1"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romsgames/search", 'GET', values, cdn);
  }
};
