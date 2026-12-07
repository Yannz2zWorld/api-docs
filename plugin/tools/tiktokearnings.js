'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok Earnings',
  category: 'Tools',
  path: '/api/tools/tiktokearnings',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get TikTok user earnings and analytics data',
  parameters: [{"name": "username", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/tiktokearnings', 'GET', values, cdn);
  }
};
