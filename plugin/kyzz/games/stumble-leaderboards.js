'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys Leaderboards",
  category: "Games",
  path: "/api/game/stumble/leaderboards",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil papan peringkat Stumble Guys",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/stumble/leaderboards", 'GET', values, cdn);
  }
};
