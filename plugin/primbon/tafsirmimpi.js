'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tafsir Mimpi',
  category: 'Primbon',
  path: '/api/primbon/tafsirmimpi',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Interpretasi mimpi berdasarkan primbon',
  parameters: [{"name": "mimpi", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/primbon/tafsirmimpi', 'GET', values, cdn);
  }
};
