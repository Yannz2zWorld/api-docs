'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Popular",
  category: "Anime",
  path: "/api/anime/anichin/popular",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch popular anime list from Anichin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/popular', 'GET', values, cdn);
  }
};
