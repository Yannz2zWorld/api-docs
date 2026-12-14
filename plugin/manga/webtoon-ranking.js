'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Webtoon — Ranking",
  category: "Manga",
  path: "/api/manga/webtoon/ranking",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve webtoon rankings from LINE Webtoon.",
  parameters: [
    {name: "type",required: false,description: "type"},
    {name: "genre",required: false,description: "genre"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/webtoon/ranking', 'GET', values, cdn);
  }
};
