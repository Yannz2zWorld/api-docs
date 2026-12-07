'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Kolombia",
  category: "Cecan",
  path: '/api/cecan/kolombia',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Kolombia",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/kolombia', 'GET', values, cdn);
  }
};
