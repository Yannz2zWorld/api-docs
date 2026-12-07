'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Bendera",
  category: "Games",
  path: "/api/game/tebakbendera",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak nama negara dari gambar bendera",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakbendera", 'GET', values, cdn);
  }
};
