'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - summerbeach",
  category: "Ephoto",
  path: "/api/ephoto/summerbeach",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"summerbeach\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/summerbeach", 'GET', values, cdn);
  }
};
