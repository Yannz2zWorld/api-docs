'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MangaSusuku — Search",
  category: "Manga",
  path: "/api/manga/mangasusuku/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comic/manhwa on MangaSusuku.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/mangasusuku/search', 'GET', values, cdn);
  }
};
