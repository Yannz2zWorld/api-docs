'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Eba",
  category: "Anime",
  path: "/api/anime/eba",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Eba.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/eba", 'GET', values, cdn);
  }
};
