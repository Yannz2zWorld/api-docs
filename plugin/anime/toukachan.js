'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Toukachan",
  category: "Anime",
  path: "/api/anime/toukachan",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Toukachan.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/toukachan", 'GET', values, cdn);
  }
};
