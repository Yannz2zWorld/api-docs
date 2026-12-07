'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cek Resi',
  category: 'Tools',
  path: '/api/tools/cekresi',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Check package resi tracking status',
  parameters: [{"name": "noresi", "required": true}, {"name": "ekspedisi", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/cekresi', 'GET', values, cdn);
  }
};
