'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'QR Code',
  category: 'Tools',
  path: '/api/tools/qrcode',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert text ke QR Code',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/qrcode', 'GET', values, cdn);
  }
};
