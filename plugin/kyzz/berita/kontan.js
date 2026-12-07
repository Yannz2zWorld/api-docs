'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kontan News",
  category: "Berita",
  path: "/api/news/kontan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Scraping berita terbaru dari Kontan.co.id",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/kontan", 'GET', values, cdn);
  }
};
