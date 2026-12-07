'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - blackpinklogo",
  category: "Ephoto",
  path: "/api/ephoto/blackpinklogo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"blackpinklogo\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/blackpinklogo", 'GET', values, cdn);
  }
};
