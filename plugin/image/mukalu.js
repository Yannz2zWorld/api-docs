'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Mukalu",
  category: "Image",
  path: "/api/image/mukalu",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Mukalu.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/mukalu", 'GET', values, cdn);
  }
};
