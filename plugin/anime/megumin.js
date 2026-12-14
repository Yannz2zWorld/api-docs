'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Megumin",
  category: "Anime",
  path: "/api/anime/megumin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Megumin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/megumin", 'GET', values, cdn);
  }
};
