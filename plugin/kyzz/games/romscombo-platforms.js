'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsCombo Platforms List",
  category: "Games",
  path: "/api/game/romscombo/platforms",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mendapatkan daftar konsol, platform, dan kategori game ROM di RomsCombo",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romscombo/platforms", 'GET', values, cdn);
  }
};
