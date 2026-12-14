'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Antara News",
  category: "Berita",
  path: "/api/news/antara-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest news and article details from Antara News.",
  parameters: [
    {name: "source",required: false,example: "antara",description: "Source news portal"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/antara', 'GET', values, cdn);
  }
};
