'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Search",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search movies and TV series on IDLIX (returns up to 70 items).",
  parameters: [
    {name: "query",required: true,description: "Search query or title"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/search', 'GET', values, cdn);
  }
};
