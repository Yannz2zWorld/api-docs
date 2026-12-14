'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Patrick",
  category: "Image",
  path: "/api/image/patrick",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Patrick.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/patrick", 'GET', values, cdn);
  }
};
