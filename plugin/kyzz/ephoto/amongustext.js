'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - amongustext",
  category: "Ephoto",
  path: "/api/ephoto/amongustext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"amongustext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/amongustext", 'GET', values, cdn);
  }
};
