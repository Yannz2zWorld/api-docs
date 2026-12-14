'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Twitter (X) Search",
  category: "Search",
  path: "/api/search/twitter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search tweets, media, and creators on X (Twitter) by keyword using Axios.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/twitter', 'GET', values, cdn);
  }
};
