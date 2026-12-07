'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Zodiak',
  category: 'Primbon',
  path: '/api/primbon/zodiak',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Informasi lengkap zodiak berdasarkan primbon',
  parameters: [{"name": "zodiak", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/zodiak', 'GET', values, cdn);
  }
};
