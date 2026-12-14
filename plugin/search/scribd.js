'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Scribd Search",
  category: "Search",
  path: "/api/search/scribd",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for documents and books on Scribd.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/scribd', 'GET', values, cdn);
  }
};
