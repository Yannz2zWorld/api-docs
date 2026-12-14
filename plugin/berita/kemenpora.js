'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kemenpora News (Ministry of Youth and Sports)",
  category: "Berita",
  path: "/api/news/kemenpora",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape official sports, athlete, and youth news from the Ministry of Youth and Sports RI (Kemenpora). Automatically retrieves 5 pages.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kemenpora', 'GET', values, cdn);
  }
};
