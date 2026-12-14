'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "BuGuruKu Education News & Materials",
  category: "Berita",
  path: "/api/news/buguruku",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape latest learning materials, teacher guides, and educational articles from BuGuruKu.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/buguruku', 'GET', values, cdn);
  }
};
