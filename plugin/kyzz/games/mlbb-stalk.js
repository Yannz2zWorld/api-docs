'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MLBB V2 STALK",
  category: "Games",
  path: "/api/game/mlbb/stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalking profil, rank, total skill, dan total match MLBB",
  parameters: [{"name":"id","required":true,"example":"1264042367"},{"name":"zone_id","required":true,"example":"15139"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/mlbb/stalk", 'GET', values, cdn);
  }
};
