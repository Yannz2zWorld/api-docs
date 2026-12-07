'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Gemini',
  category: 'Ai',
  path: '/api/ai/gemini',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Chat dengan Google Gemini',
  parameters: [{"name": "text", "required": true}, {"name": "session_id", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/gemini', 'GET', values, cdn);
  }
};
