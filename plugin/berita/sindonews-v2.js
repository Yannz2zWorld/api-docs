'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sindonews",
  category: "Berita",
  path: "/api/news/sindonews-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest headlines and read article details from Sindonews.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/sindonews', 'GET', values, cdn);
  }
};
