'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Search",
  category: "Streaming",
  path: "/api/streaming/dramabox/search-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search dramas on DramaBox by title, keyword, or performer.",
  parameters: [
    {name: "query",required: true,description: "Drama title, performer name, or keyword"},
    {name: "page",required: false,description: "Page number (default: 1)"},
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/search', 'GET', values, cdn);
  }
};
