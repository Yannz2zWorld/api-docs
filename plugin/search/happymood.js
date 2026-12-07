'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'HappyMood',
  category: 'Search',
  path: '/api/search/happymood',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search modded apps on HappyMod',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/happymood', 'GET', values, cdn);
  }
};
