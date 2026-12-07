'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Lagu",
  category: "Games",
  path: "/api/game/tebaklagu-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Lagu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebaklagu", 'GET', values, cdn);
  }
};
