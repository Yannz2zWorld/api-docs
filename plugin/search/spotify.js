'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Spotify',
  category: 'Search',
  path: '/api/search/spotify',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for tracks on Spotify',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/spotify', 'GET', values, cdn);
  }
};
