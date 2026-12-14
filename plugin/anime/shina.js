'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Shina",
  category: "Anime",
  path: "/api/anime/shina",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Shina.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/shina", 'GET', values, cdn);
  }
};
