'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Webtoon — Search",
  category: "Manga",
  path: "/api/manga/webtoon/search-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search webtoons on the Webtoons platform.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/webtoon/search', 'GET', values, cdn);
  }
};
