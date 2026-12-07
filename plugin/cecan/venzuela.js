'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Venzuela",
  category: "Cecan",
  path: '/api/cecan/venzuela',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Venzuela",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/venzuela', 'GET', values, cdn);
  }
};
