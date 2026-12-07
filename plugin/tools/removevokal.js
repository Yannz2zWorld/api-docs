'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Remove Vocal',
  category: 'Tools',
  path: '/api/tools/removevokal',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove vocal from audio',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/removevokal', 'GET', values, cdn);
  }
};
