'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sticker Pack Search",
  category: "Search",
  path: "/api/search/sticker-pack",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari sticker pack WhatsApp berdasarkan keyword di getstickerpack.com",
  parameters: [{"name":"q","required":true,"example":"meme"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/sticker-pack", 'GET', values, cdn);
  }
};
