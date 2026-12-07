'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Home",
  category: "Novel",
  path: "/api/novel/freenovel/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil rekomendasi novel pilihan dan update harian dari homepage FreeNovel",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/home", 'GET', values, cdn);
  }
};
