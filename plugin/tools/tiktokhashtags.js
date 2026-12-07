'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'TikTok Hashtags',
  category: 'Tools',
  path: '/api/tools/tiktokhashtags',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get TikTok hashtag analytics and related hashtags',
  parameters: [{"name": "hashtags", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/tiktokhashtags', 'GET', values, cdn);
  }
};
