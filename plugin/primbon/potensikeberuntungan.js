'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Potensikeberuntungan",
  category: "Primbon",
  path: "/api/primbon/potensikeberuntungan",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Potensikeberuntungan.",
  parameters: [
    { name: "nama", required: true, example: "budi", description: "Nama" },
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/potensikeberuntungan", 'GET', values, cdn);
  }
};
