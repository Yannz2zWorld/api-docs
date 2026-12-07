'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wasted',
  category: 'Editor',
  path: '/api/editor/wasted',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate wasted effect image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/editor/wasted', 'GET', values, cdn);
  }
};
