'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Keikomik Search",
  category: "Manga",
  path: "/api/manga/keikomik/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari komik di Keikomik berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"solo"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/keikomik/search", 'GET', values, cdn);
  }
};
