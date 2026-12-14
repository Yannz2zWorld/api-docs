'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Akira",
  category: "Anime",
  path: "/api/anime/akira",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Akira.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/akira", 'GET', values, cdn);
  }
};
