'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'QRIS Dynamic Generator',
  category: 'Payment',
  path: '/api/payment/qris',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Convert static merchant QRIS to dynamic with a custom nominal. Provide the source QR via file upload or url.',
  parameters: [{"name": "nominal", "required": true}, {"name": "file", "required": false}, {"name": "url", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/payment/qris', 'POST', values, cdn);
  }
};
