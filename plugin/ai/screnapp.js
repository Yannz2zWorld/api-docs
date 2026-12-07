'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Scren App',
  category: 'Ai',
  path: '/api/ai/screnapp',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan ai screnapp',
  parameters: [{"name": "url_image", "required": true}, {"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/screnapp', 'GET', values, cdn);
  }
};
