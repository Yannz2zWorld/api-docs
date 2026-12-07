'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Remini',
  category: 'Tools',
  path: '/api/tools/remini',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mengubah gambar agar terlihat lebih jernih dan hd',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/remini', 'GET', values, cdn);
  }
};
