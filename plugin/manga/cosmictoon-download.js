'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cosmictoon — Download",
  category: "Manga",
  path: "/api/manga/cosmictoon/download",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get all chapter reading images from CosmicScans (02.cosmicscans.to).",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/cosmictoon/download', 'GET', values, cdn);
  }
};
