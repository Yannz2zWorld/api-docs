'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kompas News",
  category: "Berita",
  path: "/api/news/kompas-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest headlines and read article details from Kompas.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kompas', 'GET', values, cdn);
  }
};
