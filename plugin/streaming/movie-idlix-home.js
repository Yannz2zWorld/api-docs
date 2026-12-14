'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Homepage",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get IDLIX homepage layout, banners, and curated collections.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/home', 'GET', values, cdn);
  }
};
