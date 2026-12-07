'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ttp',
  category: 'Maker',
  path: '/api/maker/ttp',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert text to centered PNG image',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/ttp', 'GET', values, cdn);
  }
};
