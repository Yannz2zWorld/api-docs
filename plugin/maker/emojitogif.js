'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Emoji to GIF Maker",
  category: "Maker",
  path: "/api/maker/emojitogif",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Convert standard emojis into animated Google Noto 3D GIF / WebP stickers.",
  parameters: [
    {name: "emoji",required: true,description: "emoji"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/emojitogif', 'GET', values, cdn);
  }
};
