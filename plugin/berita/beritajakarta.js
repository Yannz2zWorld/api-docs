'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Berita Jakarta",
  category: "Berita",
  path: "/api/news/beritajakarta",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape and read latest news from BeritaJakarta (official Jakarta provincial government news portal).",
  parameters: [
    {name: "category",required: false,example: "all",description: "Category enum filter"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/beritajakarta', 'GET', values, cdn);
  }
};
