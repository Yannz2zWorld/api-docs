'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "InfoPublik News",
  category: "Berita",
  path: "/api/news/infopublik",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape and read official Indonesian national government news from InfoPublik (Kemkomdigi).",
  parameters: [
    {name: "category",required: false,example: "all",description: "News category filter"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/infopublik', 'GET', values, cdn);
  }
};
