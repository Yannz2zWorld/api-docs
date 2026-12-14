'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Luvyaa — Search",
  category: "Manga",
  path: "/api/manga/luvyaa/search-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manhwa/comic on Luvyaa.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/luvyaa/search', 'GET', values, cdn);
  }
};
