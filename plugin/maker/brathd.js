'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Brat HD',
  category: 'Maker',
  path: '/api/maker/brathd',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Brat HD Maker',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/brathd', 'GET', values, cdn);
  }
};
