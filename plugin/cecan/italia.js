'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Italia",
  category: "Cecan",
  path: '/api/cecan/italia',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Italia",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/italia', 'GET', values, cdn);
  }
};
