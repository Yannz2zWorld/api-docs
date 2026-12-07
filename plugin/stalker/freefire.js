'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Free Fire',
  category: 'Stalker',
  path: '/api/stalker/freefire',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Free Fire player',
  parameters: [{"name": "uid", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/freefire', 'GET', values, cdn);
  }
};
