'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "IDLIX Detail",
  category: "Streaming",
  path: "/api/streaming/movie/idlix/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get full metadata, synopsis, cast, and episodes for an IDLIX movie or TV series.",
  parameters: [
    {name: "id",required: true,description: "Movie or series slug or ID"},
    {name: "type",required: false,example: "movie",description: "Type enum: movie, series"},
    {name: "season",required: false,description: "Season number (optional for series)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/movie/idlix/detail', 'GET', values, cdn);
  }
};
