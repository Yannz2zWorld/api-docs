'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Jadwal Sholat',
  category: 'Information',
  path: '/api/information/jadwalsholat',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get prayer schedule for specific city',
  parameters: [{"name": "kota", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/jadwalsholat', 'GET', values, cdn);
  }
};
