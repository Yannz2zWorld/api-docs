'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Gambar",
  category: "Games",
  path: "/api/game/tebakgambar-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Gambar",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebakgambar", 'GET', values, cdn);
  }
};
