'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Enhancer',
  category: 'Tools',
  path: '/api/tools/enhancer',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Enhance image quality',
  parameters: [{"name": "url", "required": true}, {"name": "resolusi", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/enhancer', 'GET', values, cdn);
  }
};
