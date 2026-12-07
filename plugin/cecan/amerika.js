'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Amerika",
  category: "Cecan",
  path: '/api/cecan/amerika',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Amerika",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/amerika', 'GET', values, cdn);
  }
};
