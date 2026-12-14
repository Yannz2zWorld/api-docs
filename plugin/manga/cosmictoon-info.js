'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cosmictoon — Info",
  category: "Manga",
  path: "/api/manga/cosmictoon/info",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get manga details and chapter list from CosmicScans (02.cosmicscans.to).",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/cosmictoon/info', 'GET', values, cdn);
  }
};
