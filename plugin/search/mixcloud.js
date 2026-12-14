'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mixcloud Search",
  category: "Search",
  path: "/api/search/mixcloud",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for DJ mixes, shows, tracks, or users on Mixcloud.",
  parameters: [
    {name: "query",required: true,description: "query"},
    {name: "type",required: false,example: "cloudcast",description: "type"},
    {name: "limit",required: false,description: "limit"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/mixcloud', 'GET', values, cdn);
  }
};
