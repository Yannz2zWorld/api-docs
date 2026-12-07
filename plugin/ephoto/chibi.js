'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Chibi',
  category: 'Ephoto',
  path: '/api/ephoto/chibi',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Change photo to chibi style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/chibi', 'GET', values, cdn);
  }
};
