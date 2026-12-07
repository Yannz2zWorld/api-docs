'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Balogo',
  category: 'Maker',
  path: '/api/maker/balogo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate Blue Archive style logo',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/balogo', 'GET', values, cdn);
  }
};
