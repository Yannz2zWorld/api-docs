'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Logo",
  category: "Games",
  path: "/api/game/tebaklogo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Logo",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebaklogo", 'GET', values, cdn);
  }
};
