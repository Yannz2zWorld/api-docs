'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaWave Search",
  category: "Streaming",
  path: "/api/streaming/dramawave/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search Asian mini-dramas and series by title or keyword (up to 70 items).",
  parameters: [
    {name: "query",required: true,description: "Search query or keyword"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramawave/search', 'GET', values, cdn);
  }
};
