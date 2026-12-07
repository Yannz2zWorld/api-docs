'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wink HDR',
  category: 'Tools',
  path: '/api/tools/wink',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Wink enhance video and image quality to HD resolution',
  parameters: [{"name": "url", "required": true}, {"name": "type", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/wink', 'GET', values, cdn);
  }
};
