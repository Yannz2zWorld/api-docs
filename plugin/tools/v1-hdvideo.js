'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'HD Video v1',
  category: 'Tools',
  path: '/api/tools/v1/hdvideo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale video ke resolusi HD, Full HD, 2K, atau 4K',
  parameters: [{"name": "url", "required": true}, {"name": "resolusi", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/hdvideo', 'GET', values, cdn);
  }
};
