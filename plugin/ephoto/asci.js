'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'ASCII Art',
  category: 'Ephoto',
  path: '/api/ephoto/asci',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert image to ASCII art',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/asci', 'GET', values, cdn);
  }
};
