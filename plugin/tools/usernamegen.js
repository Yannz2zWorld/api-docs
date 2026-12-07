'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Username Generator',
  category: 'Tools',
  path: '/api/tools/usernamegen',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate usernames based on keywords',
  parameters: [{"name": "name", "required": true}, {"name": "mode", "required": false}, {"name": "theme", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/usernamegen', 'GET', values, cdn);
  }
};
