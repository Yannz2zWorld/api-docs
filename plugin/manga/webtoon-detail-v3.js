'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Webtoon — Detail",
  category: "Manga",
  path: "/api/manga/webtoon/detail-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve webtoon details along with the full episode list.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/webtoon/detail', 'GET', values, cdn);
  }
};
