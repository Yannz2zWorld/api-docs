'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Steam Top Sellers",
  category: "Games",
  path: "/api/game/steam/top-sellers",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar game terlaris (top sellers) di Steam Store saat ini",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/steam/top-sellers", 'GET', values, cdn);
  }
};
