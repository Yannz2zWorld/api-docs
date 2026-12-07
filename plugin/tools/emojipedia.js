'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Emojipedia',
  category: 'Tools',
  path: '/api/tools/emojipedia',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mengambil emoji dari emojipedia',
  parameters: [{"name": "emoji", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/emojipedia', 'GET', values, cdn);
  }
};
