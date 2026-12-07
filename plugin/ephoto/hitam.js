'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Hitam',
  category: 'Ephoto',
  path: '/api/ephoto/hitam',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Transform skin tone to deep dark black',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/hitam', 'GET', values, cdn);
  }
};
