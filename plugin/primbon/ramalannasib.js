'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ramalan Nasib",
  category: "Primbon",
  path: "/api/primbon/ramalannasib",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Ramalan Nasib.",
  parameters: [
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/ramalannasib", 'GET', values, cdn);
  }
};
