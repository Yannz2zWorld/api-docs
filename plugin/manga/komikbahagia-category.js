'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Komik Bahagia Category Comics",
  category: "Manga",
  path: "/api/manga/komikbahagia/category",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "List comics filtered by category on Komik Bahagia (automatically fetches up to 5 pages with 50 items each).",
  parameters: [
    {name: "category",required: true,example: "Romance",description: "Manga category to filter by"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/komikbahagia/category', 'GET', values, cdn);
  }
};
