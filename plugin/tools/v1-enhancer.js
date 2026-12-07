'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Enhancer v1',
  category: 'Tools',
  path: '/api/tools/v1/enhancer',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Enhance image quality',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/enhancer', 'GET', values, cdn);
  }
};
