'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Shinka",
  category: "Anime",
  path: "/api/anime/shinka",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Shinka.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/shinka", 'GET', values, cdn);
  }
};
