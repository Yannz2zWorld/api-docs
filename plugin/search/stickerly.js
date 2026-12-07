'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Stickerly',
  category: 'Search',
  path: '/api/search/stickerly',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search sticker dari stickerly',
  parameters: [{"name": "q", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/search/stickerly', 'GET', values, cdn);
  }
};
