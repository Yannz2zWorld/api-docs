'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Threads Search",
  category: "Search",
  path: "/api/search/threads",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search threads, posts, and creators on Threads by keyword.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/threads', 'GET', values, cdn);
  }
};
