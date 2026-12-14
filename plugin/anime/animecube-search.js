'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AnimeCube — Search",
  category: "Anime",
  path: "/api/anime/animecube/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search donghua by keyword on AnimeCube.",
  parameters: [
    {name: "q",required: true,description: "Donghua search query keyword"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animecube/search', 'GET', values, cdn);
  }
};
