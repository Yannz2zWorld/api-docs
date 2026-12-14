'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ramalan Jodohbali",
  category: "Primbon",
  path: "/api/primbon/ramalanjodohbali-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Ramalan Jodohbali.",
  parameters: [
    { name: "nama1", required: true, description: "nama1" },
    { name: "tanggal1", required: true, description: "tanggal1" },
    { name: "bulan1", required: true, description: "bulan1" },
    { name: "tahun1", required: true, description: "tahun1" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/ramalanjodohbali", 'GET', values, cdn);
  }
};
