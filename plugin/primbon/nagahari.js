'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nagahari",
  category: "Primbon",
  path: "/api/primbon/nagahari",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Nagahari.",
  parameters: [
    { name: "tanggal", required: true, example: "12", description: "tanggal" },
    { name: "bulan", required: true, example: "5", description: "bulan" },
    { name: "tahun", required: true, example: "2000", description: "tahun" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/nagahari", 'GET', values, cdn);
  }
};
