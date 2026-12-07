'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Hari Libur Nasional',
  category: 'Information',
  path: '/api/information/hari-libur',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan informasi hari libur nasional dan event penting di Indonesia',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/information/hari-libur', 'GET', values, cdn);
  }
};
