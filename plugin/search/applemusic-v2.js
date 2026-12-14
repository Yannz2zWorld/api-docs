'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Apple Music Search",
  category: "Search",
  path: "/api/search/applemusic-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for songs, albums, and get audio previews from Apple Music.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/applemusic', 'GET', values, cdn);
  }
};
