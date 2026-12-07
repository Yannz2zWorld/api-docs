'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Qin',
  category: 'Ephoto',
  path: '/api/ephoto/qin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to qin style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/qin', 'GET', values, cdn);
  }
};
