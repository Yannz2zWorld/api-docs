'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Street Art',
  category: 'Ephoto',
  path: '/api/ephoto/street',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to street graffiti art style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/street', 'GET', values, cdn);
  }
};
