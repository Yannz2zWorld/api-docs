'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Game",
  category: "Games",
  path: "/api/game/tebakgame-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Game",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebakgame", 'GET', values, cdn);
  }
};
