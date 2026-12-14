'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sifat Karakter",
  category: "Primbon",
  path: "/api/primbon/sifatkarakter",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Sifat Karakter.",
  parameters: [
    { name: "nama", required: true, example: "budi", description: "Nama" },
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/sifatkarakter", 'GET', values, cdn);
  }
};
