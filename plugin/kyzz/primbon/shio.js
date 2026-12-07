'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Shio",
  category: "Primbon",
  path: "/api/primbon/shio",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek shio berdasarkan tahun lahir lengkap dengan sifat, rezeki, jodoh, dan yang perlu dihindari",
  parameters: [{"name":"tahun","required":true,"example":"1998"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/shio", 'GET', values, cdn);
  }
};
