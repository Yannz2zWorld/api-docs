'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Alay',
  category: 'Fun',
  path: '/api/fun/alay',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert text to alay style (Indonesian slang)',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/fun/alay', 'GET', values, cdn);
  }
};
