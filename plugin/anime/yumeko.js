'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yumeko",
  category: "Anime",
  path: "/api/anime/yumeko",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Yumeko.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/anime/yumeko", 'GET', values, cdn);
  }
};
