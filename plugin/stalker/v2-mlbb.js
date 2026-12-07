'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mobile Legends v2',
  category: 'Stalker',
  path: '/api/stalker/v2/mlbb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Mobile Legends account information',
  parameters: [{"name": "id", "required": true}, {"name": "zone", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/v2/mlbb', 'GET', values, cdn);
  }
};
