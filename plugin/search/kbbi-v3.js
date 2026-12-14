'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kbbi",
  category: "Search",
  path: "/api/search/kbbi-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Kbbi: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/kbbi", 'GET', values, cdn);
  }
};
