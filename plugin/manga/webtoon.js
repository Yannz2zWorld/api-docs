'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Webtoon Daily",
  category: "Manga",
  path: "/api/manga/webtoon",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Webtoon Daily.",
  parameters: [
    { name: "action", required: true, example: "search", description: "Jenis aksi" },
    { name: "weekday", required: false, description: "weekday" },
    { name: "lang", required: false, description: "lang" },
    { name: "titleNo", required: false, description: "titleNo" },
    { name: "ordering", required: false, description: "ordering" },
    { name: "Pagesize", required: false, description: "Pagesize" },
    { name: "offset", required: false, description: "offset" },
    { name: "episodeNo", required: false, description: "episodeNo" },
    { name: "query", required: false, example: "naruto", description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/komik/webtoon", 'GET', values, cdn);
  }
};
