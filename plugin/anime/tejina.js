'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tejina",
  category: "Anime",
  path: "/api/anime/tejina",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Tejina.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/tejina", 'GET', values, cdn);
  }
};
