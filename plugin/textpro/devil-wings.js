'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Devil Wings',
  category: 'Textpro',
  path: '/api/textpro/devil-wings',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks devil wings style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/devil-wings', 'GET', values, cdn);
  }
};
