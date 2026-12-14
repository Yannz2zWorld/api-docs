'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sfile Search",
  category: "Search",
  path: "/api/search/sfile-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for documents and public files from sfile.co.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/sfile', 'GET', values, cdn);
  }
};
