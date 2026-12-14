'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google Image Search",
  category: "Search",
  path: "/api/search/gimage",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search Google Images powered by Serper API.",
  parameters: [
    {name: "q",required: true,description: "Image search keyword"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/gimage', 'GET', values, cdn);
  }
};
