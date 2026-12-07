'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Roblox',
  category: 'Stalker',
  path: '/api/stalker/roblox',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get complete Roblox user information',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/roblox', 'GET', values, cdn);
  }
};
