'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ramalan Jodoh",
  category: "Primbon",
  path: "/api/primbon/ramalanjodoh-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Ramalan Jodoh.",
  parameters: [
    { name: "nama1", required: true, example: "budi", description: "nama1" },
    { name: "tanggal1", required: true, example: "12", description: "tanggal1" },
    { name: "bulan1", required: true, example: "5", description: "bulan1" },
    { name: "tahun1", required: true, example: "2000", description: "tahun1" },
    { name: "nama2", required: true, example: "budi", description: "nama2" },
    { name: "tanggal2", required: true, example: "12", description: "tanggal2" },
    { name: "bulan2", required: true, example: "5", description: "bulan2" },
    { name: "tahun2", required: true, example: "2000", description: "tahun2" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/ramalanjodoh", 'GET', values, cdn);
  }
};
