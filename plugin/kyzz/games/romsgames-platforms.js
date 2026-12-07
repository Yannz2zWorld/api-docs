'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsGames Platforms List",
  category: "Games",
  path: "/api/game/romsgames/platforms",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mendapatkan daftar semua konsol / platform retro dari RomsGames beserta jumlah game dan thumbnail",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romsgames/platforms", 'GET', values, cdn);
  }
};
