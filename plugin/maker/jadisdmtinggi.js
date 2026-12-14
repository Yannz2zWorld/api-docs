'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Jadi Sdmtinggi",
  category: "Maker",
  path: "/api/maker/jadisdmtinggi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Jadi Sdmtinggi.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/jadisdmtinggi", 'GET', values, cdn);
  }
};
