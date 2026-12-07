'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webtoon Search",
  category: "Manga",
  path: "/api/manga/webtoon/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari komik Webtoon (Originals & Canvas) berdasarkan keyword",
  parameters: [{"name":"query","required":true,"example":"istri"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/webtoon/search", 'GET', values, cdn);
  }
};
