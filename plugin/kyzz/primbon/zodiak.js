'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Zodiak V2",
  category: "Primbon",
  path: "/api/primbon/zodiak-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek zodiak beserta sifat, kelemahan, planet, dan elemen berdasarkan tanggal lahir",
  parameters: [{"name":"tanggal","required":true,"example":"1999-07-23"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/zodiak", 'GET', values, cdn);
  }
};
