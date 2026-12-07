'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Temp Nexray Mail',
  category: 'Tools',
  path: '/api/tools/temp-nexray',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate email sementara, lihat inbox, atau baca pesan berdasarkan email dan ID.',
  parameters: [{"name": "email", "required": false}, {"name": "id", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/temp-nexray', 'GET', values, cdn);
  }
};
