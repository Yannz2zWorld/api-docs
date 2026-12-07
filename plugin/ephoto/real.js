'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Real Human',
  category: 'Ephoto',
  path: '/api/ephoto/real',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to realistic human style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/real', 'GET', values, cdn);
  }
};
