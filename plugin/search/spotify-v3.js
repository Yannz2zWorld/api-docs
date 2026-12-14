'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Spotify",
  category: "Search",
  path: "/api/search/spotify-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Spotify: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/spotify", 'GET', values, cdn);
  }
};
