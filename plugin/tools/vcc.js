'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'VCC Generator',
  category: 'Tools',
  path: '/api/tools/vcc',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate virtual credit card numbers',
  parameters: [{"name": "type", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/vcc', 'GET', values, cdn);
  }
};
