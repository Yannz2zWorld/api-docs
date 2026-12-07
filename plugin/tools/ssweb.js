'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Website Screenshot',
  category: 'Tools',
  path: '/api/tools/ssweb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Capture a screenshot of a given website URL',
  parameters: [{"name": "url", "required": true}, {"name": "width", "required": false}, {"name": "height", "required": false}, {"name": "device_scale", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/ssweb', 'GET', values, cdn);
  }
};
