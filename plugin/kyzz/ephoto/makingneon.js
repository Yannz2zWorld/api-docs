'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - makingneon",
  category: "Ephoto",
  path: "/api/ephoto/makingneon",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"makingneon\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/makingneon", 'GET', values, cdn);
  }
};
