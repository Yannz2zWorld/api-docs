'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Anime By Genre",
  category: "Anime",
  path: "/api/anime/otakudesu/genres-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter anime by genre (enum).",
  parameters: [
    {name: "genre",required: true,example: "action",description: "Anime genre slug to filter by"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/genres', 'GET', values, cdn);
  }
};
