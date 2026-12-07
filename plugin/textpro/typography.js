'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Typography',
  category: 'Textpro',
  path: '/api/textpro/typography',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks typography style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/typography', 'GET', values, cdn);
  }
};
