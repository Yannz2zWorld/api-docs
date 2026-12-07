'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Steam Game Specials",
  category: "Games",
  path: "/api/game/steam/specials",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar game yang sedang diskon (specials) di Steam Store hari ini",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/steam/specials", 'GET', values, cdn);
  }
};
