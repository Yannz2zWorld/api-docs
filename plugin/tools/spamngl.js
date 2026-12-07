'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NGL Spam',
  category: 'Tools',
  path: '/api/tools/spamngl',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Send multiple anonymous messages to a user via NGL (https://ngl.link)',
  parameters: [{"name": "url", "required": true}, {"name": "pesan", "required": true}, {"name": "jumlah", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/spamngl', 'GET', values, cdn);
  }
};
