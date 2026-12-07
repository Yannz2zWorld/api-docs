'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube',
  category: 'Search',
  path: '/api/search/youtube',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search video dari YouTube',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/youtube', 'GET', values, cdn);
  }
};
