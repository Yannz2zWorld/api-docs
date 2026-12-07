'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mobile Legends',
  category: 'Stalker',
  path: '/api/stalker/mlbb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Mobile Legends account information',
  parameters: [{"name": "id", "required": true}, {"name": "zone", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/mlbb', 'GET', values, cdn);
  }
};
