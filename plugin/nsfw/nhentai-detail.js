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
    { name: "Query", required: true, description: "Query" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/webzone/nhentai-detail", 'GET', values, cdn);
  }
};
