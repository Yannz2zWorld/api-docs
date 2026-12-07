'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Whats-Music',
  category: 'Tools',
  path: '/api/tools/whatsmusic',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Identifikasi musik dari url audio',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/whatsmusic', 'GET', values, cdn);
  }
};
