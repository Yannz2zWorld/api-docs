'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pinterest",
  category: "Search",
  path: "/api/search/pinterest-v6",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Pinterest: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text1", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/pinterest", 'GET', values, cdn);
  }
};
