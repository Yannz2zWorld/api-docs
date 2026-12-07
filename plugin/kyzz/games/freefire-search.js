'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Search",
  category: "Games",
  path: "/api/game/freefire/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari akun Free Fire berdasarkan nickname",
  parameters: [{"name":"nickname","required":true,"example":"senos"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/search", 'GET', values, cdn);
  }
};
