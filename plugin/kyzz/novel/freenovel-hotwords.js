'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Hotwords",
  category: "Novel",
  path: "/api/novel/freenovel/hotwords",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan kata kunci trending pencarian di FreeNovel",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/hotwords", 'GET', values, cdn);
  }
};
