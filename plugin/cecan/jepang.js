'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Jepang",
  category: "Cecan",
  path: '/api/cecan/jepang',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Jepang",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/jepang', 'GET', values, cdn);
  }
};
