'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Adlinksumo',
  category: 'Tools',
  path: '/api/tools/skip/adlinksumo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Skip Link Adlinksumo',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/skip/adlinksumo', 'GET', values, cdn);
  }
};
