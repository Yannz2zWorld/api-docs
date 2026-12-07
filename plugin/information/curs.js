'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Curs',
  category: 'Information',
  path: '/api/information/curs',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mengambi informasi data perbandingan antar nilai tukar mata uang',
  parameters: [{"name": "amount", "required": true}, {"name": "source", "required": true}, {"name": "target", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/curs', 'GET', values, cdn);
  }
};
