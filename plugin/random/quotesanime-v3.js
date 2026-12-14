'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Quotes Anime",
  category: "Random",
  path: "/api/random/quotesanime-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Quotes Anime acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/quotesanime", 'GET', values, cdn);
  }
};
