'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "CNBC Indonesia News",
  category: "Berita",
  path: "/api/news/cnbc-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest business, finance, and investment news from CNBC Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/cnbc', 'GET', values, cdn);
  }
};
