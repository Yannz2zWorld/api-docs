'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Luminare',
  category: 'Ephoto',
  path: '/api/ephoto/luminare',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Cinematic 3-panel winter artwork with lantern',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/luminare', 'GET', values, cdn);
  }
};
