'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "CNA Indonesia News",
  category: "Berita",
  path: "/api/news/cna",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest news and article details from CNA Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/cna', 'GET', values, cdn);
  }
};
