'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Jadwal-Sepakbola',
  category: 'Information',
  path: '/api/information/jadwalbola',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mendapatkan jadwal pertandingan sepakbola terkini',
  parameters: [],
  async run({ values, cdn }) {
    return proxyNexray('/information/jadwalbola', 'GET', values, cdn);
  }
};
