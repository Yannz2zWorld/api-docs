'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Enhancer v2',
  category: 'Tools',
  path: '/api/tools/v2/enhancer',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Enhance image quality',
  parameters: [{"name": "url", "required": true}, {"name": "type", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v2/enhancer', 'GET', values, cdn);
  }
};
