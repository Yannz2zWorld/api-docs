'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Merdeka News",
  category: "Berita",
  path: "/api/news/merdeka",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest headlines and read article details from Merdeka.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/merdeka', 'GET', values, cdn);
  }
};
