'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: '8 Font',
  category: 'Search',
  path: '/api/search/8font',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for fonts on 8font',
  parameters: [{"name": "q", "required": true}, {"name": "page", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/search/8font', 'GET', values, cdn);
  }
};
