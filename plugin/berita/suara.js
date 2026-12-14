'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Suara News",
  category: "Berita",
  path: "/api/news/suara",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest headlines and read article details from Suara.com.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/suara', 'GET', values, cdn);
  }
};
