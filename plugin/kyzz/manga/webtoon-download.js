'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webtoon Download",
  category: "Manga",
  path: "/api/manga/webtoon/download",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar gambar episode & URL episode selanjutnya dari Webtoon",
  parameters: [{"name":"url","required":true,"example":"https://m.webtoons.com/id/fantasy/reborn-as-a-hatchling/ep-1-terlahir-sebagai-hatchling/viewer?title_no=10548&episode_no=1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/webtoon/download", 'GET', values, cdn);
  }
};
