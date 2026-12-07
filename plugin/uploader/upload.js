'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Nexray CDN',
  category: 'Uploader',
  path: '/api/upload',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Upload file ke Nexray CDN',
  parameters: [{"name": "file", "required": true}, {"name": "ttl", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/upload', 'POST', values, cdn);
  }
};
