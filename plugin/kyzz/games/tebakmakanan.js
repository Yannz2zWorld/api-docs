'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Makanan",
  category: "Games",
  path: "/api/game/tebakmakanan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak nama makanan khas dari gambar",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakmakanan", 'GET', values, cdn);
  }
};
