'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'HD Video',
  category: 'Tools',
  path: '/api/tools/hdvideo',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Enhance video quality to HD resolution',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/hdvideo', 'GET', values, cdn);
  }
};
