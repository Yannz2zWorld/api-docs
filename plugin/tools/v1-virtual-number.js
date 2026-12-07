'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Get Virtual Number v1',
  category: 'Tools',
  path: '/api/tools/v1/virtual-number',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan daftar nomor virtual atau OTP berdasarkan nomor tertentu',
  parameters: [{"name": "country_id", "required": false}, {"name": "number_id", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/v1/virtual-number', 'GET', values, cdn);
  }
};
