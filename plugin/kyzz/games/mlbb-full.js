'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MLBB V2 FULL",
  category: "Games",
  path: "/api/game/mlbb/full",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil objek lengkap profile, stats, dan history MLBB",
  parameters: [{"name":"id","required":true,"example":"1264042367"},{"name":"zone_id","required":true,"example":"15139"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/mlbb/full", 'GET', values, cdn);
  }
};
