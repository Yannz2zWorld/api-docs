'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pinterest Video',
  category: 'Search',
  path: '/api/search/pinterestvideo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search for videos on Pinterest',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/pinterestvideo', 'GET', values, cdn);
  }
};
