'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Glitch',
  category: 'Textpro',
  path: '/api/textpro/glitch',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks glitch digital',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/glitch', 'GET', values, cdn);
  }
};
