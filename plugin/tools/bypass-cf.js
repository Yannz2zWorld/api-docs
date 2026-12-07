'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Bypass Cloudflare',
  category: 'Tools',
  path: '/api/tools/bypass/cf',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Bypass Cloudflare Turnstile untuk mendapatkan token',
  parameters: [{"name": "url", "required": true}, {"name": "siteKey", "required": false}, {"name": "mode", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/bypass/cf', 'POST', values, cdn);
  }
};
