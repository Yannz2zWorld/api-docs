'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yuli",
  category: "Anime",
  path: "/api/anime/yuli",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Yuli.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/yuli", 'GET', values, cdn);
  }
};
