'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pinterest',
  category: 'Stalker',
  path: '/api/stalker/pinterest',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Pinterest user profile information',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/pinterest', 'GET', values, cdn);
  }
};
