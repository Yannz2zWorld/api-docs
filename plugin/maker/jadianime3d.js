'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Jadi Anime3d",
  category: "Maker",
  path: "/api/maker/jadianime3d",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Jadi Anime3d.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/jadianime3d", 'GET', values, cdn);
  }
};
