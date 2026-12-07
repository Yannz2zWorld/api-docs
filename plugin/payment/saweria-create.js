'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Saweria Create',
  category: 'Payment',
  path: '/api/payment/saweria/create',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Buat pembayaran saweria',
  parameters: [{"name": "username", "required": true}, {"name": "amount", "required": true}, {"name": "sender", "required": true}, {"name": "email", "required": true}, {"name": "pesan", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/payment/saweria/create', 'GET', values, cdn);
  }
};
