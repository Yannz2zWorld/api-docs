'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "MetroTV News",
  category: "Berita",
  path: "/api/news/metrotv",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest news and video stories from Metro TV News.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/metrotv', 'GET', values, cdn);
  }
};
