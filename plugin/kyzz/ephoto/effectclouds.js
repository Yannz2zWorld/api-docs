'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - effectclouds",
  category: "Ephoto",
  path: "/api/ephoto/effectclouds",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"effectclouds\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/effectclouds", 'GET', values, cdn);
  }
};
