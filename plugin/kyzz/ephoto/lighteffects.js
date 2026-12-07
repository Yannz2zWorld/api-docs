'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - lighteffects",
  category: "Ephoto",
  path: "/api/ephoto/lighteffects",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"lighteffects\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/lighteffects", 'GET', values, cdn);
  }
};
