'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CoolROM Platforms List",
  category: "Games",
  path: "/api/game/coolrom/platforms",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mendapatkan daftar semua platform / konsol game retro yang tersedia di CoolROM",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/coolrom/platforms", 'GET', values, cdn);
  }
};
