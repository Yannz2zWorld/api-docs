'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Meme",
  category: "Random",
  path: "/api/random/meme",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Meme acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/meme", 'GET', values, cdn);
  }
};
