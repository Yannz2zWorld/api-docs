'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu Search",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search Korean dramas and series by title or keyword (up to 70 items).",
  parameters: [
    {name: "query",required: true,description: "Search query or keyword"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/search', 'GET', values, cdn);
  }
};
