'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Face Swap',
  category: 'Tools',
  path: '/api/tools/faceswap',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Swap faces between two images',
  parameters: [{"name": "url1", "required": true}, {"name": "url2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/faceswap', 'GET', values, cdn);
  }
};
