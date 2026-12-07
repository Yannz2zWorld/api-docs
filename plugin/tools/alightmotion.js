'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Alight-Motion',
  category: 'Tools',
  path: '/api/tools/alightmotion',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan metadata project dari Alight Motion',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/alightmotion', 'GET', values, cdn);
  }
};
