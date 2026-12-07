'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Tebakan",
  category: "Games",
  path: "/api/game/tebak-tebakan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak-tebakan lucu dan seru beserta jawabannya",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebak-tebakan", 'GET', values, cdn);
  }
};
