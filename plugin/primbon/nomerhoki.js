'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Nomor Hoki',
  category: 'Primbon',
  path: '/api/primbon/nomerhoki',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek keberuntungan nomor telepon berdasarkan metode Bagua Shuzi',
  parameters: [{"name": "phone_number", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/nomerhoki', 'GET', values, cdn);
  }
};
