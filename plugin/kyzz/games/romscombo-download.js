'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsCombo Game Download",
  category: "Games",
  path: "/api/game/romscombo/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan URL file atau mirror download ROM dari RomsCombo tanpa streaming binary",
  parameters: [{"name":"url","required":true,"example":"https://romscombo.com/roms/god-of-war"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romscombo/download", 'GET', values, cdn);
  }
};
