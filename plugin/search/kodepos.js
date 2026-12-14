'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kodepos",
  category: "Search",
  path: "/api/search/kodepos",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Kodepos: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/kodepos", 'GET', values, cdn);
  }
};
