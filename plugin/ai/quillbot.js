'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'QuillBot',
  category: 'Ai',
  path: '/api/ai/quillbot',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with QuillBot AI',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/quillbot', 'GET', values, cdn);
  }
};
