'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Stablediffusion",
  category: "Search",
  path: "/api/search/stablediffusion",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Stablediffusion: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/stablediffusion", 'GET', values, cdn);
  }
};
