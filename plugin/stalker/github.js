'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Github',
  category: 'Stalker',
  path: '/api/stalker/github',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Stalker github untuk mencari akun github',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/github', 'GET', values, cdn);
  }
};
