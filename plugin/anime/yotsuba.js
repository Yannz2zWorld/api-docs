'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yotsuba",
  category: "Anime",
  path: "/api/anime/yotsuba",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Yotsuba.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/yotsuba", 'GET', values, cdn);
  }
};
