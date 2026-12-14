'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Doge",
  category: "Image",
  path: "/api/image/doge",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Doge.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/doge", 'GET', values, cdn);
  }
};
