'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nsfw Detect",
  category: "Tools",
  path: "/api/tools/nsfw-detect",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Nsfw Detect.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/nsfw-detect", 'GET', values, cdn);
  }
};
