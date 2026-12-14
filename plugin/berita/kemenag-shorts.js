'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kemenag Shorts Video",
  category: "Berita",
  path: "/api/news/kemenag/shorts",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch official short religious and informational video clips from the Ministry of Religious Affairs (Kemenag). Automatically retrieves 5 pages with 50 items per page.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kemenag/shorts', 'GET', values, cdn);
  }
};
