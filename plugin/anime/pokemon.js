'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pokemon",
  category: "Anime",
  path: "/api/anime/pokemon",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Pokemon.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/pokemon", 'GET', values, cdn);
  }
};
