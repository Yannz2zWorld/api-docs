'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Animeku Latest Episodes",
  category: "Anime",
  path: "/api/anime/animeku/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve recently released anime episodes (automatically fetches up to 5 pages).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animeku/latest', 'GET', values, cdn);
  }
};
