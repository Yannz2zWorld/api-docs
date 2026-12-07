'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - glowingtext",
  category: "Ephoto",
  path: "/api/ephoto/glowingtext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"glowingtext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/glowingtext", 'GET', values, cdn);
  }
};
