'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Bank Jago',
  category: 'Maker',
  path: '/api/maker/fakebank-jago',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Fake Bank Jago Maker',
  parameters: [{"name": "nama", "required": true}, {"name": "saldo", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakebank-jago', 'GET', values, cdn);
  }
};
