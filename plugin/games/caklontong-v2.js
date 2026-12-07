'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Game Cak Lontong",
  category: "Games",
  path: "/api/game/caklontong-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Dapatkan soal acak untuk game Cak Lontong",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/caklontong", 'GET', values, cdn);
  }
};
