'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Apple Music',
  category: 'Search',
  path: '/api/search/applemusic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari lagu di Apple Music',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/applemusic', 'GET', values, cdn);
  }
};
