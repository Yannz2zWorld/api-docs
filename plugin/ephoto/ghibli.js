'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ghibli',
  category: 'Ephoto',
  path: '/api/ephoto/ghibli',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert image to Studio Ghibli style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/ghibli', 'GET', values, cdn);
  }
};
