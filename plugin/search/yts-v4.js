'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yts",
  category: "Search",
  path: "/api/search/yts-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Yts: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/yts", 'GET', values, cdn);
  }
};
