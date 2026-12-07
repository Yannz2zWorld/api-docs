'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Removebg v1',
  category: 'Tools',
  path: '/api/tools/v1/removebg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove background from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/removebg', 'GET', values, cdn);
  }
};
