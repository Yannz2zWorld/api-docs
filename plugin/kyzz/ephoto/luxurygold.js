'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - luxurygold",
  category: "Ephoto",
  path: "/api/ephoto/luxurygold",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"luxurygold\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/luxurygold", 'GET', values, cdn);
  }
};
