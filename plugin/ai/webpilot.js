'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Webpilot',
  category: 'Ai',
  path: '/api/ai/webpilot',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Search and get AI-generated answers with sources from the web',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/webpilot', 'GET', values, cdn);
  }
};
