'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Gremory",
  category: "Anime",
  path: "/api/anime/gremory",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Gremory.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/gremory", 'GET', values, cdn);
  }
};
