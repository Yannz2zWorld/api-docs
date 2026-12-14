'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bard Ai",
  category: "Search",
  path: "/api/search/bard-ai",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Bard Ai: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/bard-ai", 'GET', values, cdn);
  }
};
