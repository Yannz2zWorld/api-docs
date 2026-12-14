'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cosmictoon — Search",
  category: "Manga",
  path: "/api/manga/cosmictoon/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search manga and manhwa on CosmicScans (02.cosmicscans.to).",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/cosmictoon/search', 'GET', values, cdn);
  }
};
