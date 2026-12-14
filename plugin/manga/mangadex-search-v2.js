'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaDex — Search",
  category: "Manga",
  path: "/api/manga/mangadex/search-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga/manhwa on MangaDex.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangadex/search', 'GET', values, cdn);
  }
};
