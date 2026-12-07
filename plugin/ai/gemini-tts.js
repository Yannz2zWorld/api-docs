'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Gemini Tts',
  category: 'Ai',
  path: '/api/ai/gemini-tts',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'buat pembicaraan menggunakan gemini tts',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/gemini-tts', 'GET', values, cdn);
  }
};
