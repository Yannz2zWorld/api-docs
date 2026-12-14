'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cosmictoon — Home",
  category: "Manga",
  path: "/api/manga/cosmictoon/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest updated manga releases from CosmicScans (02.cosmicscans.to).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/cosmictoon/home', 'GET', values, cdn);
  }
};
