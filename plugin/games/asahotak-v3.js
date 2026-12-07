'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Asah Otak",
  category: "Games",
  path: "/api/game/asahotak-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Asah Otak",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/asahotak", 'GET', values, cdn);
  }
};
