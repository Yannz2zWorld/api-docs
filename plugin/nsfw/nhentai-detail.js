'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nhentai Detail",
  category: "Nsfw",
  path: "/api/nsfw/nhentai-detail",
  method: 'GET',
  premium: true,
  source: 'botcahx',
  description: "Nhentai Detail.",
  parameters: [
    { name: "query", required: true, example: "177013", description: "ID nhentai" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/webzone/nhentai-detail", 'GET', values, cdn);
  }
};
