'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Blur-Face',
  category: 'Tools',
  path: '/api/tools/blurface',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat blur pada wajah dalam gambar',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/blurface', 'GET', values, cdn);
  }
};
