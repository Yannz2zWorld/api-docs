'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Hdvideo",
  category: "Tools",
  path: "/api/tools/hdvideo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Hdvideo.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/hdvideo", 'GET', values, cdn);
  }
};
