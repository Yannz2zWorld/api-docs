'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Whatmusic",
  category: "Tools",
  path: "/api/tools/whatmusic",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Whatmusic.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/whatmusic", 'GET', values, cdn);
  }
};
