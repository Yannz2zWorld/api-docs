'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Twitter X',
  category: 'Stalker',
  path: '/api/stalker/twitter',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Twitter / X user profile information',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/twitter', 'GET', values, cdn);
  }
};
