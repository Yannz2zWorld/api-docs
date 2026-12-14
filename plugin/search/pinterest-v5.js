'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pinterest Search",
  category: "Search",
  path: "/api/search/pinterest-v5",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for high-resolution images or videos on Pinterest directly without external cookie dependency.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/pinterest', 'GET', values, cdn);
  }
};
