'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - rainytext",
  category: "Ephoto",
  path: "/api/ephoto/rainytext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"rainytext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/rainytext", 'GET', values, cdn);
  }
};
