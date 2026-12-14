'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vidio Search",
  category: "Streaming",
  path: "/api/streaming/vidio/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search videos, films, series, and livestreams on Vidio.com.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/vidio/search', 'GET', values, cdn);
  }
};
