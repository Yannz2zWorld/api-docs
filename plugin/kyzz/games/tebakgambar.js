'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Gambar",
  category: "Games",
  path: "/api/game/tebakgambar",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak gambar kuis berserta kunci jawaban dan gambar",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakgambar", 'GET', values, cdn);
  }
};
