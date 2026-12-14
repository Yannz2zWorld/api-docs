'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kagura",
  category: "Anime",
  path: "/api/anime/kagura",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Kagura.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/kagura", 'GET', values, cdn);
  }
};
