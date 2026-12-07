'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Dracin Tts',
  category: 'Ai',
  path: '/api/ai/dracin-tts',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat suara dracin',
  parameters: [{"name": "text", "required": true}, {"name": "speed", "required": false}, {"name": "volume", "required": false}, {"name": "music", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/ai/dracin-tts', 'GET', values, cdn);
  }
};
