'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Gempa',
  category: 'Information',
  path: '/api/information/gempa',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan informasi gempa terkini dari BMKG',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/information/gempa', 'GET', values, cdn);
  }
};
