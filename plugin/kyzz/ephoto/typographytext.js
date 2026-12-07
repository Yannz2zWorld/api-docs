'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - typographytext",
  category: "Ephoto",
  path: "/api/ephoto/typographytext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"typographytext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/typographytext", 'GET', values, cdn);
  }
};
