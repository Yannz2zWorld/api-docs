'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - pixelglitch",
  category: "Ephoto",
  path: "/api/ephoto/pixelglitch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"pixelglitch\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/pixelglitch", 'GET', values, cdn);
  }
};
