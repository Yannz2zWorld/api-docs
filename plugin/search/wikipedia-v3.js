'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Wikipedia",
  category: "Search",
  path: "/api/search/wikipedia-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Wikipedia: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/wikipedia", 'GET', values, cdn);
  }
};
