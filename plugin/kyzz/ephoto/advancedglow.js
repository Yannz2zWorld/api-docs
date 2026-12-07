'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - advancedglow",
  category: "Ephoto",
  path: "/api/ephoto/advancedglow",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"advancedglow\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/advancedglow", 'GET', values, cdn);
  }
};
