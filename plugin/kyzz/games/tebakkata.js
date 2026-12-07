'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Kata",
  category: "Games",
  path: "/api/game/tebakkata",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Permainan tebak kata acak",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakkata", 'GET', values, cdn);
  }
};
