'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tiktoks",
  category: "Search",
  path: "/api/search/tiktoks",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Tiktoks: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/tiktoks", 'GET', values, cdn);
  }
};
