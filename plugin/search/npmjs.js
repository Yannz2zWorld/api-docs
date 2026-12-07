'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NPM-Package',
  category: 'Search',
  path: '/api/search/npmjs',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari package di npm registry',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/npmjs', 'GET', values, cdn);
  }
};
