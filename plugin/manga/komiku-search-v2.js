'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komiku — Search",
  category: "Manga",
  path: "/api/manga/komiku/search-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga and comics from Komiku.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komiku/search', 'GET', values, cdn);
  }
};
