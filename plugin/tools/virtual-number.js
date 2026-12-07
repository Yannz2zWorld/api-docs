'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Get Virtual Number',
  category: 'Tools',
  path: '/api/tools/virtual-number',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan daftar nomor virtual atau OTP berdasarkan nomor tertentu',
  parameters: [{"name": "number", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/virtual-number', 'GET', values, cdn);
  }
};
