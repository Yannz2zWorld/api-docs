'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'MPLS Twibbon',
  category: 'Canvas',
  path: '/api/canvas/mpls',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate MPLS twibbon from photo URL',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/mpls', 'GET', values, cdn);
  }
};
