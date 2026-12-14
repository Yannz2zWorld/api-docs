'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Miku",
  category: "Anime",
  path: "/api/anime/miku",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Miku.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/miku", 'GET', values, cdn);
  }
};
