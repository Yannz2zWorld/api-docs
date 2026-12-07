'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sticker Pack Detail",
  category: "Search",
  path: "/api/search/sticker-pack/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail sticker pack (list sticker + link download) dari slug atau url",
  parameters: [{"name":"url","required":false,"example":"https://store.line.me/stickershop/product/9905221/en"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/sticker-pack/detail", 'GET', values, cdn);
  }
};
