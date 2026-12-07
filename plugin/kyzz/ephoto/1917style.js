'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - 1917style",
  category: "Ephoto",
  path: "/api/ephoto/1917style",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"1917style\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/1917style", 'GET', values, cdn);
  }
};
