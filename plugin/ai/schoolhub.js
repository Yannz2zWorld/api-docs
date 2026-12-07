'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'SchoolHub',
  category: 'Ai',
  path: '/api/ai/schoolhub',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat with SchoolHub AI for students',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/schoolhub', 'GET', values, cdn);
  }
};
