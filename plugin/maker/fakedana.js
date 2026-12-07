'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Fake Dana',
  category: 'Maker',
  path: '/api/maker/fakedana',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Fake Dana Maker',
  parameters: [{"name": "nominal", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/fakedana', 'GET', values, cdn);
  }
};
