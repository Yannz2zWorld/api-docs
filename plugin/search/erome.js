'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "EroMe Search",
  category: "Search",
  path: "/api/search/erome",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for albums and content on EroMe.",
  parameters: [
    {name: "query",required: true,description: "query"},
    {name: "page",required: false,description: "page"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/erome', 'GET', values, cdn);
  }
};
