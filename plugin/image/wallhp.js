'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Wallhp",
  category: "Image",
  path: "/api/image/wallhp",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Wallhp.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/wallpaper/wallhp", 'GET', values, cdn);
  }
};
