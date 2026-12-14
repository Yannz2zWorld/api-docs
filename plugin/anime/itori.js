'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Itori",
  category: "Anime",
  path: "/api/anime/itori",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Itori.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/itori", 'GET', values, cdn);
  }
};
