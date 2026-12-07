'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mafia',
  category: 'Ephoto',
  path: '/api/ephoto/mafia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Change photo to mafia style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/mafia', 'GET', values, cdn);
  }
};
