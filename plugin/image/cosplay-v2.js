'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cosplay",
  category: "Image",
  path: "/api/image/cosplay-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Cosplay.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/wallpaper/cosplay", 'GET', values, cdn);
  }
};
