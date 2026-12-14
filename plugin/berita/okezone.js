'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Okezone News",
  category: "Berita",
  path: "/api/news/okezone",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest news and article details from Okezone.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/okezone', 'GET', values, cdn);
  }
};
