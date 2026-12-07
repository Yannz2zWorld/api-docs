'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - flagtext",
  category: "Ephoto",
  path: "/api/ephoto/flagtext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"flagtext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/flagtext", 'GET', values, cdn);
  }
};
