'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Dailymotion Search",
  category: "Search",
  path: "/api/search/dailymotion",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for public videos from Dailymotion.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/dailymotion', 'GET', values, cdn);
  }
};
