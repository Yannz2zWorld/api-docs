'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "BBC News Indonesia",
  category: "Berita",
  path: "/api/news/bbc",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest news and article details from BBC News Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/bbc', 'GET', values, cdn);
  }
};
