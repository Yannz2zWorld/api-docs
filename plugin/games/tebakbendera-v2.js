'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Bendera",
  category: "Games",
  path: "/api/game/tebakbendera-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Bendera",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebakbendera", 'GET', values, cdn);
  }
};
