'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Arti Nama',
  category: 'Primbon',
  path: '/api/primbon/artinama',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan arti nama dari primbon',
  parameters: [{"name": "name", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/artinama', 'GET', values, cdn);
  }
};
