'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeWatermark v2',
  category: 'Tools',
  path: '/api/tools/v2/dewatermark',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove watermark from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v2/dewatermark', 'GET', values, cdn);
  }
};
