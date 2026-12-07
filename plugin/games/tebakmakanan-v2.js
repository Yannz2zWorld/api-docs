'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Makanan",
  category: "Games",
  path: "/api/game/tebakmakanan-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Makanan",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebakmakanan", 'GET', values, cdn);
  }
};
