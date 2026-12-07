'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - deletingtext",
  category: "Ephoto",
  path: "/api/ephoto/deletingtext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"deletingtext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/deletingtext", 'GET', values, cdn);
  }
};
