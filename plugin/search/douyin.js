'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Douyin",
  category: "Search",
  path: "/api/search/douyin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Douyin: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/douyin", 'GET', values, cdn);
  }
};
