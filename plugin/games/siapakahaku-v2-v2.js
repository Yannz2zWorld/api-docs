'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Siapakah Aku",
  category: "Games",
  path: "/api/game/siapakahaku-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Siapakah Aku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/siapakahaku", 'GET', values, cdn);
  }
};
