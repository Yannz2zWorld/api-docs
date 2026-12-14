'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google News",
  category: "Berita",
  path: "/api/news/gnews",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search topics on Google News and read article content.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/gnews', 'GET', values, cdn);
  }
};
