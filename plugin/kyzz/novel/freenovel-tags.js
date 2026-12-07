'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Tags",
  category: "Novel",
  path: "/api/novel/freenovel/tags",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar tag populer di FreeNovel",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/tags", 'GET', values, cdn);
  }
};
