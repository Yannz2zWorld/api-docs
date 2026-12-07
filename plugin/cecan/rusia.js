'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Rusia",
  category: "Cecan",
  path: '/api/cecan/rusia',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Rusia",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/rusia', 'GET', values, cdn);
  }
};
