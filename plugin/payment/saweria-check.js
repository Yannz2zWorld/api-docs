'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Saweria Check',
  category: 'Payment',
  path: '/api/payment/saweria/check',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek status pembayaran saweria',
  parameters: [{"name": "transactionid", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/payment/saweria/check', 'GET', values, cdn);
  }
};
