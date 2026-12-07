'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok Photo',
  category: 'Search',
  path: '/api/search/tiktokphoto',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mencari foto di TikTok',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/tiktokphoto', 'GET', values, cdn);
  }
};
