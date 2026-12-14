'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Google",
  category: "Search",
  path: "/api/search/google",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Google: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text1", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/google", 'GET', values, cdn);
  }
};
