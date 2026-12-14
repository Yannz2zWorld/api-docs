'use strict';
const { proxySiputzx } = require('../../lib/siputzxProxy');

module.exports = {
  name: "Ramalan Zodiak",
  category: "Primbon",
  path: "/api/primbon/zodiak-v4",
  method: 'GET',
  premium: false,
  source: 'siputzx',
  description: "Ramalan zodiak: angka, aroma, planet, dan sifat keberuntungan.",
  parameters: [
    {name: "zodiak", required: true, example: "leo", description: "Nama zodiak (aries, taurus, gemini, ...)"}
  ],
  async run({ values, cdn }) {
    return proxySiputzx('/api/primbon/zodiak', 'GET', values, cdn);
  }
};
