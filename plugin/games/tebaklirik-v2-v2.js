'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Tebak Lirik",
  category: "Games",
  path: "/api/game/tebaklirik-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Tebak Lirik",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebaklirik", 'GET', values, cdn);
  }
};
