'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Removebg v2',
  category: 'Tools',
  path: '/api/tools/v2/removebg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove background from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v2/removebg', 'GET', values, cdn);
  }
};
