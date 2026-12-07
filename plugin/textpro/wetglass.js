'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wet Glass',
  category: 'Textpro',
  path: '/api/textpro/wetglass',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat efek teks wet glass style',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/wetglass', 'GET', values, cdn);
  }
};
