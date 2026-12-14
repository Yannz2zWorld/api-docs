'use strict';
const { proxySiputzx } = require('../../lib/siputzxProxy');

module.exports = {
  name: "Karakter Free Fire",
  category: "Games",
  path: "/api/games/karakter-freefire",
  method: 'GET',
  premium: false,
  source: 'siputzx',
  description: "Karakter Free Fire acak: nama, gambar, dan kemampuannya. Cocok buat game tebak karakter.",
  parameters: [],
  async run({ values, cdn }) {
    return proxySiputzx('/api/games/karakter-freefire', 'GET', values, cdn);
  }
};
