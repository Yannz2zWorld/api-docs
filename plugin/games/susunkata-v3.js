'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Susun Kata",
  category: "Games",
  path: "/api/games/susunkata-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil soal susun kata secara random beserta tipe dan jawaban.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/susun-kata", 'GET', values, cdn);
  }
};
