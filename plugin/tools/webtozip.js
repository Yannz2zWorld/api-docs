'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Web to ZIP',
  category: 'Tools',
  path: '/api/tools/webtozip',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert website to ZIP file',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/webtozip', 'GET', values, cdn);
  }
};
