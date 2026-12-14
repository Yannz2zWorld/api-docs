'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komikindo — Search",
  category: "Manga",
  path: "/api/manga/komikindo/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga/manhwa on komikindo.ch.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikindo/search', 'GET', values, cdn);
  }
};
