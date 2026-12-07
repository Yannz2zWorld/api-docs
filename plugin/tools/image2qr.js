'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Image To QR',
  category: 'Tools',
  path: '/api/tools/image2qr',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert an image into a QR code pointing to that image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/image2qr', 'GET', values, cdn);
  }
};
