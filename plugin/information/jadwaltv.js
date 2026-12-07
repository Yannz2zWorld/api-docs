'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Jadwal TV',
  category: 'Information',
  path: '/api/information/jadwaltv',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get TV schedule for specific channel',
  parameters: [{"name": "channel", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/information/jadwaltv', 'GET', values, cdn);
  }
};
