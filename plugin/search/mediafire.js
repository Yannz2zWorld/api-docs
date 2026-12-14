'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mediafire Search",
  category: "Search",
  path: "/api/search/mediafire",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for public files from Mediafire (via mediafiretrend).",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/mediafire', 'GET', values, cdn);
  }
};
