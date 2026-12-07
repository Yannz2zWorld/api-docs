'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webtoon Detail",
  category: "Manga",
  path: "/api/manga/webtoon/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail komik Webtoon beserta daftar episode",
  parameters: [{"name":"url","required":true,"example":"https://m.webtoons.com/id/fantasy/reborn-as-a-hatchling/list?title_no=10548"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/webtoon/detail", 'GET', values, cdn);
  }
};
