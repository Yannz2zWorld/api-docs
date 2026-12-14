'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik6 — Search",
  category: "Manga",
  path: "/api/manga/komik6/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga on Komik6.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komik6/search', 'GET', values, cdn);
  }
};
