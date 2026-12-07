'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Tebak Nama Game",
  category: "Games",
  path: "/api/game/tebakgame",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tebak nama judul game dari screenshot atau gambar",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/tebakgame", 'GET', values, cdn);
  }
};
