'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Check Rekening',
  category: 'Information',
  path: '/api/information/check-rekening',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek informasi rekening bank',
  parameters: [{"name": "number", "required": true}, {"name": "bank", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/check-rekening', 'GET', values, cdn);
  }
};
