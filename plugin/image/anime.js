'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Anime",
  category: "Image",
  path: "/api/image/anime",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Anime.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/anime", 'GET', values, cdn);
  }
};
