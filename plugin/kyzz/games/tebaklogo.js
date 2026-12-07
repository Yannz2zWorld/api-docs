'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Logo",
  category: "Games",
  path: "/api/game/tebaklogo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak merk/logo dari gambar",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebaklogo", 'GET', values, cdn);
  }
};
