'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Kemkes News (Ministry of Health)",
  category: "Berita",
  path: "/api/news/kemkes",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape official press releases and health news from the Ministry of Health RI (Kemkes). Automatically retrieves 5 pages.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/kemkes', 'GET', values, cdn);
  }
};
