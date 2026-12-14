'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sokuja Popular",
  category: "Anime",
  path: "/api/anime/sokuja/popular",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch popular anime from Sokuja.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/sokuja/popular', 'GET', values, cdn);
  }
};
