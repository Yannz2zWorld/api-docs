'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kontan News",
  category: "Berita",
  path: "/api/news/kontan-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest investment, finance, and economic news from Kontan.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kontan', 'GET', values, cdn);
  }
};
