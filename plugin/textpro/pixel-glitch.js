'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Pixel Glitch',
  category: 'Textpro',
  path: '/api/textpro/pixel-glitch',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks pixel glitch style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/pixel-glitch', 'GET', values, cdn);
  }
};
