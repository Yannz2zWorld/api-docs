'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Monochrome',
  category: 'Ephoto',
  path: '/api/ephoto/monochrome',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Change photo to monochrome style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/monochrome', 'GET', values, cdn);
  }
};
