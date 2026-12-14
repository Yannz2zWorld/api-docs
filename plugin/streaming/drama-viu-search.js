'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu Search",
  category: "Streaming",
  path: "/api/streaming/drama/viu/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search Asian dramas, movies, and variety shows on Viu (automatically page 1-5, up to 70 items).",
  parameters: [
    {name: "query",required: true,description: "Search query or title"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/viu/search', 'GET', values, cdn);
  }
};
