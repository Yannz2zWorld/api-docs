'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kumparan Trending News",
  category: "Berita",
  path: "/api/news/kumparan",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest trending stories and read articles from Kumparan.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kumparan', 'GET', values, cdn);
  }
};
