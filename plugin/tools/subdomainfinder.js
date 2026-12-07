'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Subdomain Finder',
  category: 'Tools',
  path: '/api/tools/subdomainfinder',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Find subdomains for a domain',
  parameters: [{"name": "domain", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/subdomainfinder', 'GET', values, cdn);
  }
};
