'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Converter',
  category: 'Tools',
  path: '/api/tools/converter',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Konversi WebP ke PNG atau MP4',
  parameters: [{"name": "url", "required": true}, {"name": "format", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/converter', 'GET', values, cdn);
  }
};
