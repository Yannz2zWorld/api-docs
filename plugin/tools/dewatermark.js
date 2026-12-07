'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'DeWatermark',
  category: 'Tools',
  path: '/api/tools/dewatermark',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menghapus watermark dari gambar',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/dewatermark', 'GET', values, cdn);
  }
};
