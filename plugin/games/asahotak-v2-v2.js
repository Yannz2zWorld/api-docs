'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Asah Otak",
  category: "Games",
  path: "/api/game/asahotak-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil soal asah otak secara random beserta jawaban.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/game/asah-otak", 'GET', values, cdn);
  }
};
