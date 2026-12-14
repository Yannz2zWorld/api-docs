'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Webp2mp4",
  category: "Tools",
  path: "/api/tools/webp2mp4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Webp2mp4.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/webp2mp4", 'GET', values, cdn);
  }
};
