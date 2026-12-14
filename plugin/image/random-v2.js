'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Random",
  category: "Image",
  path: "/api/image/random-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Random.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/random", 'GET', values, cdn);
  }
};
