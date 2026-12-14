'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kecocokan Nama",
  category: "Primbon",
  path: "/api/primbon/kecocokannama",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Kecocokan Nama.",
  parameters: [
    { name: "nama", required: true, example: "budi", description: "Nama" },
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/kecocokannama", 'GET', values, cdn);
  }
};
