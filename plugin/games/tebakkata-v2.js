'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Kata",
  category: "Games",
  path: "/api/game/tebakkata-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Kata",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebakkata", 'GET', values, cdn);
  }
};
