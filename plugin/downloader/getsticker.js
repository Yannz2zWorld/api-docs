'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "GetStickerPack Download",
  category: "Downloader",
  path: "/api/download/getsticker",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve sticker image links from getstickerpack.com packs.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/getsticker', 'GET', values, cdn);
  }
};
