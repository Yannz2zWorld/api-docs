'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsGames Game Download",
  category: "Games",
  path: "/api/game/romsgames/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link direct download file ROM dari RomsGames tanpa streaming file binary",
  parameters: [{"name":"url","required":true,"example":"https://www.romsgames.net/playstation-2-rom-fifa-13/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romsgames/download", 'GET', values, cdn);
  }
};
