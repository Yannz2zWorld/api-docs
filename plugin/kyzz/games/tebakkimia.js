'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Kimia",
  category: "Games",
  path: "/api/game/tebakkimia",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kuis tebak unsur dan lambang tabel periodik kimia",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakkimia", 'GET', values, cdn);
  }
};
