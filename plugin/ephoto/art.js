'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Art',
  category: 'Ephoto',
  path: '/api/ephoto/art',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to art style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/art', 'GET', values, cdn);
  }
};
