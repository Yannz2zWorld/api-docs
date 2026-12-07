'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Tebak Makanan",
  category: "Games",
  path: "/api/game/tebakmakanan-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil soal tebak makanan secara random beserta gambar, jawaban, dan deskripsi.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/tebak-makanan", 'GET', values, cdn);
  }
};
