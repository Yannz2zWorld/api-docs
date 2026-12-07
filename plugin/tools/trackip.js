'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Track IP',
  category: 'Tools',
  path: '/api/tools/trackip',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan informasi IP',
  parameters: [{"name": "target", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/trackip', 'GET', values, cdn);
  }
};
