'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Code Snap',
  category: 'Maker',
  path: '/api/maker/codesnap',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Create code snippet image',
  parameters: [{"name": "code", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/codesnap', 'GET', values, cdn);
  }
};
