'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Keneki",
  category: "Anime",
  path: "/api/anime/keneki",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Keneki.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/keneki", 'GET', values, cdn);
  }
};
