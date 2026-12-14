'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Browse",
  category: "Streaming",
  path: "/api/streaming/dramabox/browse-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Browse dramas by genre category ID and page number.",
  parameters: [
    {name: "genre",required: false,description: "Genre ID (default: 0 for all)"},
    {name: "page",required: false,description: "Page number (default: 1)"},
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/browse', 'GET', values, cdn);
  }
};
