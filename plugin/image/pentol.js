'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pentol",
  category: "Image",
  path: "/api/image/pentol",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Pentol.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/pentol", 'GET', values, cdn);
  }
};
