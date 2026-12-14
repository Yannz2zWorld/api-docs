'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Latest Releases",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get newest movie and series releases from IDLIX (automatically page 1-5, up to 70 items).",
  parameters: [
    {name: "type",required: false,example: "all",description: "Content type enum: all, movie, series"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/latest', 'GET', values, cdn);
  }
};
