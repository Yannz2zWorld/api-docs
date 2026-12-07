'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsGames Game Detail",
  category: "Games",
  path: "/api/game/romsgames/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail game dari RomsGames (judul, platform, file size, rating, thumbnail, deskripsi)",
  parameters: [{"name":"url","required":true,"example":"https://www.romsgames.net/playstation-2-rom-fifa-13/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romsgames/detail", 'GET', values, cdn);
  }
};
