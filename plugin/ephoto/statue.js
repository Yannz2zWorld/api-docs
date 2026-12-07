'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Statue',
  category: 'Ephoto',
  path: '/api/ephoto/statue',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to giant statue style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/statue', 'GET', values, cdn);
  }
};
