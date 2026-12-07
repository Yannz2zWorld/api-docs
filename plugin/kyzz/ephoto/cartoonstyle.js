'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - cartoonstyle",
  category: "Ephoto",
  path: "/api/ephoto/cartoonstyle",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"cartoonstyle\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/cartoonstyle", 'GET', values, cdn);
  }
};
