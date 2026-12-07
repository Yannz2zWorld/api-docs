'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan India",
  category: "Cecan",
  path: '/api/cecan/india',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan India",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/india', 'GET', values, cdn);
  }
};
