'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Categories",
  category: "Novel",
  path: "/api/novel/freenovel/categories",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar kategori & genre novel yang tersedia di FreeNovel",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/categories", 'GET', values, cdn);
  }
};
