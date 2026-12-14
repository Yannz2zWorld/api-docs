'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Webp2png",
  category: "Tools",
  path: "/api/tools/webp2png",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Webp2png.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/webp2png", 'GET', values, cdn);
  }
};
