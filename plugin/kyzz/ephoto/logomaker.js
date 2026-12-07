'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - logomaker",
  category: "Ephoto",
  path: "/api/ephoto/logomaker",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"logomaker\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/logomaker", 'GET', values, cdn);
  }
};
