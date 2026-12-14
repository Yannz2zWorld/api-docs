'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Zerochan",
  category: "Search",
  path: "/api/search/zerochan",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetches anime and waifu artworks from Zerochan.",
  parameters: [
    {name: "query",required: true,description: "Search anime character or series tag on Zerochan"},
    {name: "count",required: false,description: "Number of image results to return (1-5, default: 1)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/zerochan', 'GET', values, cdn);
  }
};
