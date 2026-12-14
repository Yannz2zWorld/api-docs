'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Wikimedia",
  category: "Search",
  path: "/api/search/wikimedia",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Wikimedia: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text1", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/wikimedia", 'GET', values, cdn);
  }
};
