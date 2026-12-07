'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Cinematic',
  category: 'Ephoto',
  path: '/api/ephoto/cinematic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to cinematic style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/cinematic', 'GET', values, cdn);
  }
};
