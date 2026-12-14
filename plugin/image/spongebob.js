'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Spongebob",
  category: "Image",
  path: "/api/image/spongebob",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Spongebob.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/spongebob", 'GET', values, cdn);
  }
};
