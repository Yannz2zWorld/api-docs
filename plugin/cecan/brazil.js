'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cecan Brazil",
  category: "Cecan",
  path: '/api/cecan/brazil',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Gambar random cecan Brazil",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/cecan/brazil', 'GET', values, cdn);
  }
};
