'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Resep",
  category: "Search",
  path: "/api/search/resep",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Resep: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/resep", 'GET', values, cdn);
  }
};
