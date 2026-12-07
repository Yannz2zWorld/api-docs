'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Write Cream',
  category: 'Ai',
  path: '/api/ai/writecream',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Write Creame AI.',
  parameters: [{"name": "text", "required": true}, {"name": "logic", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/writecream', 'GET', values, cdn);
  }
};
