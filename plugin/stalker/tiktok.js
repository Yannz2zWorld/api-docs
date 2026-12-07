'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok',
  category: 'Stalker',
  path: '/api/stalker/tiktok',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get TikTok user profile information',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/tiktok', 'GET', values, cdn);
  }
};
