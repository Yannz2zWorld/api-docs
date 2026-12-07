'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SnackVideo',
  category: 'Stalker',
  path: '/api/stalker/snackvideo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get user profile from SnackVideo',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/snackvideo', 'GET', values, cdn);
  }
};
