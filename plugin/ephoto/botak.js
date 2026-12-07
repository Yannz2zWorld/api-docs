'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Botak',
  category: 'Ephoto',
  path: '/api/ephoto/botak',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'change photo to bald style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/botak', 'GET', values, cdn);
  }
};
