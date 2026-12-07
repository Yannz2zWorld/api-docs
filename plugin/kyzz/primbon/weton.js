'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Weton Jawa",
  category: "Primbon",
  path: "/api/primbon/weton",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Hitung weton (hari + pasaran Jawa), neptu, pancasuda, dan padewan berdasarkan tanggal lahir",
  parameters: [{"name":"tanggal","required":true,"example":"2000-05-17"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/weton", 'GET', values, cdn);
  }
};
