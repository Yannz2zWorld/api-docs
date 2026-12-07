'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Grow A Garden Stock',
  category: 'Information',
  path: '/api/information/growagarden',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan informasi stok dari Grow A Garden',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/information/growagarden', 'GET', values, cdn);
  }
};
