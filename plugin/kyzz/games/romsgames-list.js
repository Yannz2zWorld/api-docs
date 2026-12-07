'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsGames Games by Platform",
  category: "Games",
  path: "/api/game/romsgames/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game berdasarkan konsol / platform di RomsGames",
  parameters: [{"name":"platform","required":true,"example":"playstation-2"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romsgames/list", 'GET', values, cdn);
  }
};
