'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'GitHub',
  category: 'Search',
  path: '/api/search/github',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari file di GitHub',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/github', 'GET', values, cdn);
  }
};
