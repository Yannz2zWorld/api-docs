'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Attp',
  category: 'Maker',
  path: '/api/maker/attp',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Attp Maker',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/attp', 'GET', values, cdn);
  }
};
