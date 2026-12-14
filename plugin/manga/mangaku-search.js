'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaKu — Search",
  category: "Manga",
  path: "/api/manga/mangaku/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comic / manga on MangaKu.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangaku/search', 'GET', values, cdn);
  }
};
