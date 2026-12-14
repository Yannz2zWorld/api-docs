'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Home",
  category: "Anime",
  path: "/api/anime/anichin/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch home data (Popular Today & Latest Update) from Anichin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/home', 'GET', values, cdn);
  }
};
