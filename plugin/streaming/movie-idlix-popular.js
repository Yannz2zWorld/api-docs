'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Popular",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/popular",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get popular movies and series from IDLIX (automatically page 1-5, up to 70 items).",
  parameters: [
    {name: "type",required: false,example: "all",description: "Content type: all, movie, or series"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/popular', 'GET', values, cdn);
  }
};
