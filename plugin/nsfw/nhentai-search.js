'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nhentai Search",
  category: "Nsfw",
  path: "/api/nsfw/nhentai-search",
  method: 'GET',
  premium: true,
  source: 'botcahx',
  description: "Nhentai Search.",
  parameters: [
    { name: "query", required: true, example: "neko", description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/webzone/nhentai-search", 'GET', values, cdn);
  }
};
