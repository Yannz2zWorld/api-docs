'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Xnxx",
  category: "Nsfw",
  path: "/api/nsfw/xnxx",
  method: 'GET',
  premium: true,
  source: 'botcahx',
  description: "Xnxx.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/search/xnxx", 'GET', values, cdn);
  }
};
