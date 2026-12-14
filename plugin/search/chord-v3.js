'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Chord",
  category: "Search",
  path: "/api/search/chord-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cari Chord: kirim kata kunci, dapat hasilnya.",
  parameters: [
    { name: "song", required: true, description: "song" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/chord", 'GET', values, cdn);
  }
};
