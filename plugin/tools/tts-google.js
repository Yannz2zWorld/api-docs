'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Google TTS',
  category: 'Tools',
  path: '/api/tools/tts-google',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert text to speech using Google TTS',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/tts-google', 'GET', values, cdn);
  }
};
