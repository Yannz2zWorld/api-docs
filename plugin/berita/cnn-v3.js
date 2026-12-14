'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "CNN Indonesia News",
  category: "Berita",
  path: "/api/news/cnn-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest national and international news from CNN Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/cnn', 'GET', values, cdn);
  }
};
