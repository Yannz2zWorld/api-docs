'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Search Bible",
  category: "Search",
  path: "/api/search/bible",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search Bible verses and chapters by keyword (Indonesian language).",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/bible', 'GET', values, cdn);
  }
};
