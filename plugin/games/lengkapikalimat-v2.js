'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Lengkapi Kalimat",
  category: "Games",
  path: "/api/game/lengkapikalimat-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Lengkapi Kalimat",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/lengkapikalimat", 'GET', values, cdn);
  }
};
