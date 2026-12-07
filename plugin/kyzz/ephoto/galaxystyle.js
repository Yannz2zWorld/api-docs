'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - galaxystyle",
  category: "Ephoto",
  path: "/api/ephoto/galaxystyle",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"galaxystyle\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/galaxystyle", 'GET', values, cdn);
  }
};
