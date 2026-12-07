'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Removebg',
  category: 'Tools',
  path: '/api/tools/removebg',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menghapus background dari gambar dengan rapi',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/removebg', 'GET', values, cdn);
  }
};
