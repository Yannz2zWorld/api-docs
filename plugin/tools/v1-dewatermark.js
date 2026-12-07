'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeWatermark v1',
  category: 'Tools',
  path: '/api/tools/v1/dewatermark',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove watermark from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/dewatermark', 'GET', values, cdn);
  }
};
