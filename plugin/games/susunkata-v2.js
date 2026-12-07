'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Susun Kata",
  category: "Games",
  path: "/api/games/susunkata-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Susun Kata",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/susunkata", 'GET', values, cdn);
  }
};
