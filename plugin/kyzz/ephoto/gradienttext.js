'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - gradienttext",
  category: "Ephoto",
  path: "/api/ephoto/gradienttext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"gradienttext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/gradienttext", 'GET', values, cdn);
  }
};
