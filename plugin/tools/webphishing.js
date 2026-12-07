'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Web Phishing',
  category: 'Tools',
  path: '/api/tools/webphishing',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cek url website apakah phishing atau tidak',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/webphishing', 'GET', values, cdn);
  }
};
