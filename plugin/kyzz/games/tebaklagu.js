'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Lagu",
  category: "Games",
  path: "/api/game/tebaklagu",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak judul lagu dan artis berdasarkan potongan audio lagu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebaklagu", 'GET', values, cdn);
  }
};
