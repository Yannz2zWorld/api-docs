'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsCombo Game Detail",
  category: "Games",
  path: "/api/game/romscombo/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail game dari RomsCombo (publisher, konsol, developer, downloads, rating, rilis, thumbnail)",
  parameters: [{"name":"url","required":true,"example":"https://romscombo.com/roms/god-of-war"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romscombo/detail", 'GET', values, cdn);
  }
};
