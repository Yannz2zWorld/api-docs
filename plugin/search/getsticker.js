'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "GetStickerPack Search",
  category: "Search",
  path: "/api/search/getsticker",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for sticker packs from getstickerpack.com.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/getsticker', 'GET', values, cdn);
  }
};
