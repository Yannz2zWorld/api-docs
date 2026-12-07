'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Simi Simi',
  category: 'Ai',
  path: '/api/ai/simisimi',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Simi Simi',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/simisimi', 'GET', values, cdn);
  }
};
