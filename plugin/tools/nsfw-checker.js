'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NSFW Checker',
  category: 'Tools',
  path: '/api/tools/nsfw-checker',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Check if image is NSFW or safe',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/nsfw-checker', 'GET', values, cdn);
  }
};
