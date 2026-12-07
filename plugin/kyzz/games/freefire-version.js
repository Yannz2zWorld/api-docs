'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Version Check",
  category: "Games",
  path: "/api/game/freefire/version",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek versi dan server login Free Fire terbaru",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/version", 'GET', values, cdn);
  }
};
