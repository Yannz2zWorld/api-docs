'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - watercolortext",
  category: "Ephoto",
  path: "/api/ephoto/watercolortext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"watercolortext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/watercolortext", 'GET', values, cdn);
  }
};
