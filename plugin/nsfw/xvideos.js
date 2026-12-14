'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Xvideos",
  category: "Nsfw",
  path: "/api/nsfw/xvideos",
  method: 'GET',
  premium: true,
  source: 'botcahx',
  description: "Xvideos.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/xvideos", 'GET', values, cdn);
  }
};
