'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Google',
  category: 'Search',
  path: '/api/search/googleimage',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for images on Google Images by providing a search query',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/googleimage', 'GET', values, cdn);
  }
};
