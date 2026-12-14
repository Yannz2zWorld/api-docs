'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik Bahagia Search",
  category: "Manga",
  path: "/api/manga/komikbahagia/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga and comics catalogue on Komik Bahagia (automatically fetches up to 5 pages with 50 items each).",
  parameters: [
    {name: "query",required: true,description: "Search keyword"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikbahagia/search', 'GET', values, cdn);
  }
};
