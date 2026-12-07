'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Threads',
  category: 'Stalker',
  path: '/api/stalker/threads',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Threads user profile information',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/threads', 'GET', values, cdn);
  }
};
