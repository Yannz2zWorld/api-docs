'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'YouTube',
  category: 'Stalker',
  path: '/api/stalker/youtube',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Stalker youtube untuk mencari akun youtube',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/youtube', 'GET', values, cdn);
  }
};
