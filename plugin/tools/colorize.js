'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Colorize',
  category: 'Tools',
  path: '/api/tools/colorize',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Warnai gambar hitam putih',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/colorize', 'GET', values, cdn);
  }
};
