'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Anime Detail",
  category: "Anime",
  path: "/api/anime/otakudesu/detail-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Anime synopsis, metadata, and episode list from Otakudesu",
  parameters: [
    {name: "url",required: true,description: "Otakudesu anime detail page URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/detail', 'GET', values, cdn);
  }
};
