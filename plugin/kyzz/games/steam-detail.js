'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Steam Game Detail",
  category: "Games",
  path: "/api/game/steam/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail lengkap game Steam Store (harga Rupiah, diskon, developer, genre, spesifikasi PC, screenshots, video trailer)",
  parameters: [{"name":"url","required":true,"example":"https://store.steampowered.com/app/1245620/ELDEN_RING/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/steam/detail", 'GET', values, cdn);
  }
};
