'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "YouTube Search",
  category: "Search",
  path: "/api/search/youtube-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search YouTube videos by keyword.",
  parameters: [
    {name: "query",required: true,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/youtube', 'GET', values, cdn);
  }
};
