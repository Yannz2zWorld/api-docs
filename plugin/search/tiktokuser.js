'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok User',
  category: 'Search',
  path: '/api/search/tiktokuser',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan postingan dari user TikTok',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/tiktokuser', 'GET', values, cdn);
  }
};
