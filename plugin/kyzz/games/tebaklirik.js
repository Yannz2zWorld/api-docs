'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Lirik",
  category: "Games",
  path: "/api/game/tebaklirik",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak lirik lanjutan dari potongan bait lagu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebaklirik", 'GET', values, cdn);
  }
};
