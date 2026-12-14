'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Isuzu",
  category: "Anime",
  path: "/api/anime/isuzu",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Isuzu.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/isuzu", 'GET', values, cdn);
  }
};
