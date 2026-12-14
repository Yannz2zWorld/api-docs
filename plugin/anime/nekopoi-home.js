'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Nekopoi Home",
  category: "Anime",
  path: "/api/anime/nekopoi/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape the anime homepage from Nekopoi.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/nekopoi/home', 'GET', values, cdn);
  }
};
