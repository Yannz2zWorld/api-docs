'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bratvid HD',
  category: 'Maker',
  path: '/api/maker/bratvidhd',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Bratvid HD Maker',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/bratvidhd', 'GET', values, cdn);
  }
};
