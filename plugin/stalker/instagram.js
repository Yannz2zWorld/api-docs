'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Instagram',
  category: 'Stalker',
  path: '/api/stalker/instagram',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Instagram user profile information and posts',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/instagram', 'GET', values, cdn);
  }
};
