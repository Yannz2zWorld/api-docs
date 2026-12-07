'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mobile Legends v1',
  category: 'Stalker',
  path: '/api/stalker/v1/mlbb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Mobile Legends player information',
  parameters: [{"name": "id", "required": true}, {"name": "zone", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/v1/mlbb', 'GET', values, cdn);
  }
};
