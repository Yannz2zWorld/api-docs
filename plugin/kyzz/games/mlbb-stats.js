'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MLBB V2 STATS",
  category: "Games",
  path: "/api/game/mlbb/stats",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil statistik karier dan hero MLBB",
  parameters: [{"name":"id","required":true,"example":"1264042367"},{"name":"zone_id","required":true,"example":"15139"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/mlbb/stats", 'GET', values, cdn);
  }
};
