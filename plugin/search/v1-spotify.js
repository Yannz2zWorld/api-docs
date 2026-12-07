'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Spotify v1',
  category: 'Search',
  path: '/api/search/v1/spotify',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for tracks on Spotify',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/v1/spotify', 'GET', values, cdn);
  }
};
