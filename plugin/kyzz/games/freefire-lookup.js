'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Lookup Cluster",
  category: "Games",
  path: "/api/game/freefire/lookup",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari akun Free Fire lintas cluster berdasarkan UID",
  parameters: [{"name":"id","required":true,"example":"6197446967"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/lookup", 'GET', values, cdn);
  }
};
