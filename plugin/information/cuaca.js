'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cuaca',
  category: 'Information',
  path: '/api/information/cuaca',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get weather forecast from BMKG for specific location',
  parameters: [{"name": "kota", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/cuaca', 'GET', values, cdn);
  }
};
