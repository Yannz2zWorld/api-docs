'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Nekopoi Detail",
  category: "Anime",
  path: "/api/anime/nekopoi/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get detailed anime information from Nekopoi.",
  parameters: [
    {name: "url",required: true,description: "Nekopoi anime post URL or slug"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/nekopoi/detail', 'GET', values, cdn);
  }
};
