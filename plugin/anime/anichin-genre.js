'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Genre",
  category: "Anime",
  path: "/api/anime/anichin/genre",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter anime by genre on Anichin.",
  parameters: [
    {name: "genre",required: true,example: "action",description: "Anime genre to filter by"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/genre', 'GET', values, cdn);
  }
};
