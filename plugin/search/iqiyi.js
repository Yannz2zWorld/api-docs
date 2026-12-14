'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "iQIYI Search",
  category: "Search",
  path: "/api/search/iqiyi",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search movies, dramas, anime, and variety shows on iQIYI.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/iqiyi', 'GET', values, cdn);
  }
};
