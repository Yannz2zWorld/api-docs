'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Arti Tarot",
  category: "Primbon",
  path: "/api/primbon/artitarot",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Arti Tarot.",
  parameters: [
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/artitarot", 'GET', values, cdn);
  }
};
