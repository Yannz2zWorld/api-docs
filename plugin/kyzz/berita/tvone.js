'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TVOne News",
  category: "Berita",
  path: "/api/news/tvone",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Scraping berita terbaru dari TVOne News",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/tvone", 'GET', values, cdn);
  }
};
