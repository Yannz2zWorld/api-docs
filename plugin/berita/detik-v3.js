'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Detik News",
  category: "Berita",
  path: "/api/news/detik-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get headlines, latest news, popular news, tags, and read article details from Detikcom.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/detik', 'GET', values, cdn);
  }
};
