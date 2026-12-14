'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "KomikCast — Search",
  category: "Manga",
  path: "/api/manga/komikcast/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search comic / manhwa on KomikCast.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikcast/search', 'GET', values, cdn);
  }
};
