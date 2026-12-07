'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NPM Package',
  category: 'Stalker',
  path: '/api/stalker/npmjs',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get NPM package information and version details',
  parameters: [{"name": "name", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/npmjs', 'GET', values, cdn);
  }
};
