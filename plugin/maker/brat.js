'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Brat',
  category: 'Maker',
  path: '/api/maker/brat',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Brat Maker',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/brat', 'GET', values, cdn);
  }
};
