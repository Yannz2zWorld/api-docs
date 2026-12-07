'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Search",
  category: "Novel",
  path: "/api/novel/freenovel/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel di FreeNovel berdasarkan kata kunci / judul",
  parameters: [{"name":"query","required":true,"example":"ceo"},{"name":"page","required":false,"example":"1"},{"name":"limit","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/search", 'GET', values, cdn);
  }
};
