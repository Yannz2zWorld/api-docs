'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Upscale',
  category: 'Tools',
  path: '/api/tools/upscale',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Upscale gambar lebih hd',
  parameters: [{"name": "url", "required": true}, {"name": "resolusi", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/upscale', 'GET', values, cdn);
  }
};
