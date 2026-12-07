'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - glitchtext",
  category: "Ephoto",
  path: "/api/ephoto/glitchtext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"glitchtext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/glitchtext", 'GET', values, cdn);
  }
};
