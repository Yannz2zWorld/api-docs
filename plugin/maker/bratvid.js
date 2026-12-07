'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bratvid',
  category: 'Maker',
  path: '/api/maker/bratvid',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Bratvid Maker.',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/bratvid', 'GET', values, cdn);
  }
};
