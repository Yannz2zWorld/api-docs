'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CoolROM Search",
  category: "Games",
  path: "/api/game/coolrom/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari ROM / game retro di CoolROM berdasarkan query",
  parameters: [{"name":"query","required":true,"example":"tekken"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/coolrom/search", 'GET', values, cdn);
  }
};
