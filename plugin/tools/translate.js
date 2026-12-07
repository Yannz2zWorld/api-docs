'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Translate',
  category: 'Tools',
  path: '/api/tools/translate',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menerjemahkan teks ke berbagai bahasa',
  parameters: [{"name": "text", "required": true}, {"name": "lang", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/translate', 'GET', values, cdn);
  }
};
