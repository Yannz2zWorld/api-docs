'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Unblur Image',
  category: 'Tools',
  path: '/api/tools/unblur',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Remove blur from images using AI',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/unblur', 'GET', values, cdn);
  }
};
